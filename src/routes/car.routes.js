import { Router } from "express";
import carsController from "../controller/cars.js";
import validation from "../middleware/validation.js";
const carsRouter=Router()

carsRouter.post("/cars",validation,carsController.carCreate)
        .get("/cars",carsController.getAllCars)
export default carsRouter