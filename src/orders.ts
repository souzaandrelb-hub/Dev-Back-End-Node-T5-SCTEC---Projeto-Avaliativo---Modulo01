import { pool } from "./database";
import { Order, CreateOrderInput, OrderItem } from "./types";
import { getCustomerById } from "./customers";
import { getProductById } from "./products";


export async function createOrder(order: CreateOrderInput): Promise<Order> {
  await getCustomerById(order.customerId);

  if (order.items.length === 0) {
    throw new Error("O pedido deve conter pelo menos um produto");
  }

  const productIds = new Set<number>();
  for (const item of order.items) {
    await getProductById(item.productId);
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new Error("Quantidade inválida");
    }
    if (productIds.has(item.productId)) {
      throw new Error("Este produto já existe no pedido");
    }
    productIds.add(item.productId);
  }

  const client = await pool.connect();

  try {
    await client.query("BEGIN");
        const result = await client.query<Order>(
      `
            INSERT INTO orders (customer_id)
            VALUES ($1)
            RETURNING order_id AS "orderId", customer_id AS "customerId", order_date AS "orderDate",
            status

    `,
      [order.customerId],
    );
    const orderId = result.rows[0].orderId;
    for (const item of order.items) {
      const productId = item.productId;
      const quantity = item.quantity;

      const inventoryResult = await client.query(
        `
          UPDATE inventory
          SET quantity = quantity - $1
          WHERE product_id = $2
            AND quantity >= $1
       `,
        [quantity, productId],
      );
      if (inventoryResult.rowCount === 0) {
        throw new Error(
          "Estoque insuficiente ou produto sem estoque cadastrado",
        );
      }
      const priceResult = await client.query<{ price: number }>(
        `
          SELECT price
          FROM products
          WHERE product_id = $1
        `,
        [item.productId],
      );
      if (priceResult.rows.length === 0) {
        throw new Error ("Produto não encontrado")
      }
      const unitPrice = priceResult.rows[0].price;

      await client.query<OrderItem>(
        `
          INSERT INTO order_item (order_id, product_id, quantity, unit_price)
          VALUES ($1, $2, $3, $4)
          RETURNING order_id AS "orderId", product_id AS "productId", quantity, unit_price AS "unitPrice"
        `,
        [orderId, productId, quantity, unitPrice],
      );
    }    
    await client.query("COMMIT");
    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
