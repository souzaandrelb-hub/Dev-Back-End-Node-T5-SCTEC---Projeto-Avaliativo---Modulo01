import 'dotenv/config';
import { Pool } from "pg";

export const pool = new Pool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT), // utilizada a conversão para número para contornar um eventual erro, quando o número da porta não for um número.
});

export async function initDatabase() {
    await pool.query('SELECT 1');
    console.log('Banco inicializado');
}