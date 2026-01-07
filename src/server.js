import express from "express"
import { config } from "dotenv"
import carsRouter from "./routes/car.routes.js"
import customersRouter from "./routes/customers.routes.js"
import ordersRouter from "./routes/orders.routes.js"
import paymentsRouter from "./routes/payments.routes.js"

config()

const server= express()
server.use(express.json())
server.use(carsRouter)
server.use(customersRouter)
server.use(ordersRouter)
server.use(paymentsRouter)
server.listen(process.env.PORT,()=>{
    console.log("Server is running...");
    
})  