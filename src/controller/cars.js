
import carService from "../services/cars.js";
class CarsController{
    constructor(){

    }
    
    async getAllCars(req,res){
       const data= await carService.getAllCars()
        res.send(data)
    }

    async carCreate(req,res){
        const data=await carService.carCreate(req.body)
        res.send(data)
        
    }

}   

const carsController= new CarsController()

export default carsController