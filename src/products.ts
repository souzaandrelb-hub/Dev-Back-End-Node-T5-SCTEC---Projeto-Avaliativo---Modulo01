import { pool } from "./database"
import { Product } from "./types"

type ProductInput = Omit<Product, "productId">;

export async function createProduct(product: ProductInput): Promise<Product> {
    

    // Validações

    if(!product.name.trim()) {
        throw new Error("Nome do produto é obrigatório");
    }

    if(!product.price) {
        throw new Error("Preço do produto é obrigatório");
    }

    const result = await pool.query<Product>(
        ` 
            INSERT INTO products (name, unit_price) 
            VALUES ($1, $2)
            RETURNING product_id as "productId", name, unit_price
        `,
        [
            product.name, 
            product.price
        ]
        
    );
    if(result.rows.length === 0) {
        throw new Error("Não foi possível cadastrar o produto")
    }
    return result.rows[0];
}

export async function getAllProducts(): Promise<Product[]> {
    const result = await pool.query<Product> (
        `
            SELECT product_id AS "productId", name, unit_price
            FROM products
            ORDER BY product_Id 
        `
       
    );

     return result.rows;
}

export async function getProductById(productId: number): Promise<Product> {
    if(!Number.isInteger(productId) || productId <= 0) {
        throw new Error("Código Id inválido")
    }
    const result = await pool.query<Product>(
        `
            SELECT product_id AS "productId", name, unit_price
            FROM products
            WHERE product_id = $1;       
        `,

        [ 
            productId
        ]
    )
    if(result.rows.length === 0) {
        throw new Error("Produto não encontrado");
    }
    return result.rows[0];
}

export async function updateProduct(productId: number, product: ProductInput): Promise<Product> {
    if(!Number.isInteger(productId) || productId <= 0) {
        throw new Error("Id inválido");
    }
    const result = await pool.query<Product>(
        `
            UPDATE products
            SET name = $1, price = $2
            WHERE product_id = $3
            RETURNIN product_id AS "productId", name, unit_price
        
        `,
        [
            product.name,
            product.price,
            productId
        ]

    );
    if(!result.rows[0]) {
        throw new Error("Produto não localizado")
    }
    return result.rows[0];
}

export async function deleteProduct(productId: number): Promise<void> {
    if(!Number.isInteger(productId) || productId <= 0) {
        throw new Error("Id inválido");
    
    }
    const result = await pool.query<Product>(
        `
            DELETE FROM products 
            WHERE product_id = $1
            RETURNING *
        `,

         [
            productId
         ]
    );

    if(result.rowCount === 0) {
        throw new Error("Produto não encontrado")
    }
}
