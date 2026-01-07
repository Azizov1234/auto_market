
import paymentsService from "../services/payments.js";
class PaymentsController{
    constructor(){

    }
    
    async getAllPayments(req,res){
       const data= await paymentsService.getAllPayments()
        res.send(data)
    }
    async createPayments(req,res){
        const data= await paymentsService.createPayments(req.body)
        res.send(data)
    }

   
    

}   

const paymentsController= new PaymentsController()

export default paymentsController