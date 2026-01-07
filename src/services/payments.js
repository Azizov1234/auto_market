import pool from "../database/config.js"
class PaymentsService {
    constructor(){}

    async getAllPayments(){
        const payments= await pool.query("select * from payments")
        
        
        return payments.rows
    }
    async createPayments(data){
        const {orderId,amount}=data
        const existsOrderId= await pool.query("select * from orders where id=$1",[orderId])
        if(existsOrderId.rowCount===0){
            return{
                statusbar:404,
                message:"This Order Id not found"
            }
        }
        
        await pool.query("insert into payments(orderId,amount) values($1,$2)",[orderId,amount])
        return {
            status:200,
            message:"Succesfully paided"
        }
    }
}

const paymentsService = new PaymentsService();

export default paymentsService;
