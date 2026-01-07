
import customersService from "../services/customers.js";
class CustomersController{
    constructor(){

    }
    
    async getAllCustomers(req,res){
       const data= await customersService.getAllCustomers()
        res.send(data)
    }

    async customersCreate(req,res){
        const data=await customersService.customersCreate(req.body)
        res.send(data)
        
    }

}   

const customersController= new CustomersController()

export default customersController