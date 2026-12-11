import { pool } from "./database";
import { Product, Inventory, InventoryWithProductName } from "./types";
import { getProductById } from "./products";

export async function createInventory(
  productId: number,
  quantity: number,
  minimumStock: number,
): Promise<Inventory> {
  // Validações
  const product = await getProductById(productId);
  if (!product) {
    throw new Error("Produto não encontrado");
  }
  const inventory = await getInventoryByProductId(productId);
  if (inventory) {
    throw new Error("Já existe estoque para este produto");
  }

  if (quantity < 0) {
    throw new Error("Quantidade inválida");
  }

  if (minimumStock < 0) {
    throw new Error("Estoque mínimo inválido");
  }

  const result = await pool.query<Inventory>(
    `
            INSERT INTO inventory (product_Id, quantity, minimum_stock) 
            VALUES ($1, $2, $3)
            RETURNING product_id AS "productId", quantity, minimum_stock AS "minimumStock"
        `,

    [productId, quantity, minimumStock],
  );

  return result.rows[0];
}

export async function getInventoryByProductId(
  productId: number,
): Promise<Inventory> {
  if (!Number.isInteger(productId) || productId <= 0) {
    throw new Error("Id inválido");
  }
  const result = await pool.query<Inventory>(
    `
            SELECT product_id AS "productId", quantity, minimum_stock AS "minimumStock"
            FROM inventory
            WHERE product_id = $1;
        `,
    [productId],
  );

  if (result.rows.length === 0) {
    throw new Error("Estoque não encontrado");
  }

  return result.rows[0];
}

export async function getAllInventory(): Promise<InventoryWithProductName[]> {
  const result = await pool.query<InventoryWithProductName>(
    `
        SELECT product_id AS "productId", name, quantity, minimum_stock AS "minimumStock"
        FROM inventory 
        JOIN products 
        ON products.product_id = inventory.product_id;
    `,
  );
  return result.rows;
}

export async function addStock(
  productId: number,
  quantity: number,
): Promise<Inventory> {
  const product = await getProductById(productId);
  if (!product) {
    throw new Error("Produto não encontrado");
  }

  const inventory = await getInventoryByProductId(productId);
  if (!inventory) {
    throw new Error("Não existe estoque para este produto");
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Quantidade inválida");
  }

  const result = await pool.query<Inventory>(
    `
        UPDATE inventory 
        SET quantity = quantity + $2
        WHERE product_id = $1
        RETURNING product_id AS "productId", quantity, minimum_stock AS "minimumStock"

    `,
    [productId, quantity],
  );
  return result.rows[0];
}

export async function removeStock(
  productId: number,
  quantity: number,
): Promise<Inventory> {
  const product = await getProductById(productId);
  if (!product) {
    throw new Error("Produto não encontrado");
  }

  const inventory = await getInventoryByProductId(productId);
  if (!inventory) {
    throw new Error("Não existe estoque para este produto");
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error("Quantidade inválida");
  }

  if (inventory.quantity < quantity) {
    throw new Error("Estoque insuficiente");
  }

  const result = await pool.query<Inventory>(
    `
            UPDATE inventory
            SET quantity = quantity - $2
            WHERE product_id = $1
            RETURNING product_id AS "productId", quantity, 
            minimum_stock AS "minimumStock"
        `,
    [productId, quantity],
  );
  return result.rows[0];
}
