import { Router } from "express";
import ordersController from "../controller/orders.js";
import validation from "../middleware/validation.js";
const ordersRouter=Router()

ordersRouter.get("/orders/:id",ordersController.searchDebt)
        .post("/orders",validation,ordersController.ordersCreate)
        .get("/orders",ordersController.getAllOrders)
export default ordersRouter