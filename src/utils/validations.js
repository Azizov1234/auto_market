import Joi from "joi"



class Validations{
    constructor(){

    }

    carSchema=Joi.object({
        name: Joi.string().alphanum().required(),
        price: Joi.number().required(),
        year:Joi.number().min(2020).max(2026).required()
    })
   ordersSchema=Joi.object({
            carid:Joi.number().required(),
            customerid:Joi.number().required(),
            start_date:Joi.string().required(),
            end_date:Joi.string().required(),
            month_count:Joi.number().valid(1,3,6).required(),
            amount:Joi.number().required()

        })
    paymentsSchema=Joi.object({
        orderId:Joi.number().required(),
        amount:Joi.number().required()
    })
    }
   


const validations=new Validations() 


export default validations