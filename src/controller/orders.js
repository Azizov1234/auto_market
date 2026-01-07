
import ordersService from "../services/orders.js";
class OrdersController{
    constructor(){

    }
    async searchDebt(req,res){
        const data = await ordersService.searchDebt(req.params.id)

        res.json({
            
            message:data.message?data.message:"succes",
            data:data.succes?data:null
        })

    }
    
    async getAllOrders(req,res){
       const data= await ordersService.getAllOrders()
        res.send(data)
    }

    async ordersCreate(req,res){
        const data=await ordersService.OrdersCreate(req.body)
        res.send(data)
        
    }

}   

const ordersController= new OrdersController()

export default ordersController