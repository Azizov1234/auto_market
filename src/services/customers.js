import pool from "../database/config.js"
class CustomersService {
    constructor(){}

    async getAllCustomers(){
        const customers= await pool.query("select * from customers")
        return customers.rows
    }
    async customersCreate(data){   

        const { full_name, contact} = data;
        await pool.query("insert into customers(full_name, contact) values($1,$2)",[full_name, contact])
        

        return{
            message:"Customers succesfully created"
        }
        
     
  }
}

const customersService = new CustomersService();

export default customersService;
