import { Router } from "express";
import customersController from "../controller/customers.js";

const customersRouter=Router()

customersRouter.post("/customers",customersController.customersCreate)
        .get("/customers",customersController.getAllCustomers)
export default customersRouter