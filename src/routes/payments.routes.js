import { Router } from "express";
import paymentsController from "../controller/payments.js";
import validation from "../middleware/validation.js";

const paymentsRouter=Router()

paymentsRouter.get("/payments",paymentsController.getAllPayments)
        .post("/payments",validation, paymentsController.createPayments)
export default paymentsRouter