import { initDatabase } from "./database";
import { Customer, Product } from "./types";

import {
  createCustomer,
  getAllCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
} from "./customers";

import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "./products";


// Teste de conexão com o banco de dados

async function testConnection() {
  await initDatabase();
}

/////////// Clientes

// Inserir cliente

async function testCreateCustomer(): Promise<Customer> {
  const customer = await createCustomer({
    name: "João Carlos Silva",
    email: "joao.silva@yahoo.com",
    cpf: "12345678905",
  });

  console.log(customer);
  return customer;
}

// Mostrar todos os clientes

async function testGetAllCustomers(): Promise<void> {
  const customers = await getAllCustomers();
  console.table(customers);
}

// Mostrar cliente por Id

async function testGetCustomerById(id: number): Promise<void> {
  const customer = await getCustomerById(id);
  console.log(customer);
}

// Atualizar cliente

async function testUpdateCustomer(id: number): Promise<void> {
  const customer = await updateCustomer(id, {
    name: "João Carlos Silva",
    email: "joao.silva@gmail.com",
    cpf: "12345678905",
  });
  console.table(customer);
}

// Deletar cliente

async function testDeleteCustomer(id: number): Promise<void> {
  const customer = await deleteCustomer(id);
  console.log(customer);
}

// Execução das funções

async function main(): Promise<void> {
  try {
    // await initDatabase();
    const customer = await testCreateCustomer();
    await testGetAllCustomers();
    await testGetCustomerById(customer.customerId);
    await testUpdateCustomer(customer.customerId);
    await testDeleteCustomer(customer.customerId);
  } catch (error) {
    console.error(error);
  }
}

main();

/////////// Produtos

// Inserir produtos
async function testCreateProduct(): Promise<Product> {
  const product = await createProduct({
    name: "Baquetas Vic Firth American Classic 5A",
    price: 119.90
  });
  console.log(product);
  return product;
}

// Mostrar todos os produtos
async function testGetAllProducts(): Promise<void> {
  const products = await getAllProducts();
  console.table(products);
}

// Mostrar produto por ID
async function testGetProductById(id: number): Promise<void> {
  const product = await getProductById(id);
  console.log(product);
}

// Atualizar produto
async function testUpdateProduct(id: number): Promise<void> {
  const product = await updateProduct(id, {
    name: "Baquetas Vic Firth American Classic 5A",
    price: 110.00,
  });
  console.log(product);
}

// Deletar produto
async function testDeleteProduct(id: number): Promise<void> {
  const product = await deleteProduct(id);
  console.table(product);
}

// Execução das funções relacionadas a produto
async function mainProduct(): Promise<void> {
  try {
    const product = await testCreateProduct();
    await testGetAllProducts();
    await testGetProductById(product.productId);
    await testUpdateProduct(product.productId);
    await testDeleteProduct(product.productId);
  } catch (error) {
    console.error(error);
  }

}

mainProduct();
