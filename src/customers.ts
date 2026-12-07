import { pool } from "./database";
import { Customer } from "./types";

type CustomerInput = Omit<Customer, "customerId">;

export async function createCustomer(customer: CustomerInput): Promise<Customer> {

    // Validações

    if(!customer.name.trim()) {
        throw new Error("Nome é obrigatório");
    }

    if(!customer.email.trim()) {
        throw new Error("E-mail é obrigatório");

    }

    if(!customer.cpf.trim()) {
        throw new Error("CPF é obrigatório");
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if(!emailRegex.test(customer.email)) {
        throw new Error("E-mail inválido");
    }

    const cpfClean = customer.cpf.replace(/\D/g, "")
    if(cpfClean.length !== 11) {
        throw new Error("CPF inválido");
    }

    // 
    const result = await pool.query<Customer>(
        `
            INSERT INTO customers (name, email, cpf) VALUES ($1, $2, $3) 
            RETURNING customer_id AS "customerId", name, email, cpf
        `,
        [
            customer.name, 
            customer.email, 
            customer.cpf
        ],
    );

    if(result.rows.length === 0) {
        throw new Error("Não foi possível cadastrar o cliente")
    }

    return result.rows[0];
}

export async function getAllCustomers(): Promise<Customer[]> { 
    const result = await pool.query<Customer>(
        `
            SELECT customer_id AS "customerId", name, email, cpf 
            FROM customers
            ORDER BY customer_id
        `
    );

    return result.rows;

}

export async function getCustomerById(customerId: number): Promise<Customer> { 

    if(!Number.isInteger(customerId) || customerId <= 0) { 
        throw new Error("Código Id inválido")
    }
    const result = await pool.query<Customer>(
        `
            SELECT customer_id AS "customerId", name, email, cpf FROM customers
            WHERE customer_id = $1;
        `,
        [customerId]
    );

    return result.rows[0];

}

export async function updateCustomer(customerId:number, customer: CustomerInput): Promise<Customer> {

    if(!Number.isInteger(customerId) || customerId <= 0) {
        throw new Error("Id inválido");
    }

    const result = await pool.query<Customer>(
        `
            UPDATE customers 
            SET name = $1, email = $2, cpf = $3
            WHERE customer_id = $4
            RETURNING customer_id AS "customerId", name, email, cpf
        `,
        [
            customer.name, 
            customer.email,
            customer.cpf, 
            customerId
        ]
    
    );

    if(!result.rows[0]) {
        throw new Error("Cliente não localizado");
    }

    return result.rows[0];
}

export async function deleteCustomer (customerId: number): Promise<void> {
    if(!Number.isInteger(customerId) || customerId <= 0) {
        throw new Error("Id inválido");
    }
    const result = await pool.query<Customer>(
        `
            DELETE FROM customers 
            WHERE customer_id = $1
            RETURNING *
        `,
        [
            customerId
        ]
    
    );

    if(result.rowCount === 0) {
        throw new Error("Cliente não encontrado");
    }
}