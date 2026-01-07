import pool from "../database/config.js";

class OrdersService {
    async searchDebt(id){
        const existsOrderId= await pool.query("select * from orders where id=$1",[id])
        if(existsOrderId.rowCount===0){
            return{
                statusbar:404,
                message:"This Order Id not found"
            }
        }
        let total_paid= await pool.query("select sum(amount) from payments where orderid=$1",[id])
        total_paid=total_paid.rows[0].sum 
        
        
        let price=await pool.query("select price from cars where id=$1",[existsOrderId.rows[0].carid])
        const month={           
            1:1.15,
            3:1.30,
            6:1.55

        }
        let expected= month[existsOrderId.rows[0].month_count]*price.rows[0].price
        const debt= expected-total_paid
        return {
            data:{
                ...existsOrderId,
            }
        }
        
    }
    async getAllOrders() {
        const orders = await pool.query("SELECT * FROM orders");
        return orders.rows;
    }

    async OrdersCreate(data) {
        const { carid, customerid, start_date, end_date, amount,month_count } = data;
        const price= await pool.query("select price from cars where id=$1 ",[carid])
        if(price.rowCount===0) return {
            status:404,
            message:"This is carId  not found"
        }
        const existsCustomer= await pool.query("select id from customers where id=$1",[customerid])
        if(existsCustomer.rowCount===0) return {
            status:404,
            message:"This customerId is not found"
        }
        const percent = price.rows[0].price*0.2
        
        
        if(amount<percent){
            return{
                status:400,
                message:"Boshlangich to'lov yetarli emas"
            }
        }
        
        const orderId=await pool.query(
            `INSERT INTO orders 
             ( carid, customerid, start_date, end_date,month_count) 
             VALUES ($1, $2, $3, $4, $5) RETURNING id`,
            [carid, customerid, start_date,end_date,month_count]
        );
        await pool.query("insert into payments(orderid,amount) values($1,$2)",[orderId.rows[0].id,amount])

        return { message: "Orders successfully created"};
    }
}

export default new OrdersService();
