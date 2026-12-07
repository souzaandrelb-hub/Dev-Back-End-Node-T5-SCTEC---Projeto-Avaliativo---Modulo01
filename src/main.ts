import { initDatabase } from './database';
import { 
    createCustomer, 
    getAllCustomers, 
    getCustomerById, 
    updateCustomer, 
    deleteCustomer 
} from './customers';
import { Customer } from './types';


// Teste de conexão com o banco de dados


async function testConnection() {
    await initDatabase();
}


// Inserir cliente 

async function testCreateCustomer(): Promise<Customer> { 
    const customer = await createCustomer({
            name: 'João Carlos Silva', 
            email: 'joao.silva@yahoo.com', 
            cpf: '12345678905'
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

async function testUpdateCustomer(id: number): Promise<void> {
    const customer = await updateCustomer(id, {
        name: 'João Carlos Silva',
        email: 'joao.silva@gmail.com', 
        cpf: '12345678905'        
    }, 
);
    console.table(customer);
}

async function testDeleteCustomer(id: number): Promise<void> {
    const customer = await deleteCustomer(id);
    console.log(customer);
}

// Execução das funções 

async function main(): Promise<void> {
    try{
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



