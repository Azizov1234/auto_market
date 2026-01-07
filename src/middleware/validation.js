import validations from "../utils/validations.js";


export default async (req,res,next)=>{
    
    if(req.method=="POST"  && req.url=="/cars"){
        const {error} = validations.carSchema.validate(req.body)
        if(error){
            return res.status(400).json({
                status:400,
                message:error.details[0].message
            })
        }
    }
    if(req.method=="POST"  && req.url=="/orders"){
        const {error} = validations.ordersSchema.validate(req.body)
        if(error){
            
            
            return res.status(400).json({
                status:400,
                message:error.details[0].message
            })
        }
    }
    if(req.method==="POST" && req.url==="/payments"){
        const {error}=validations.paymentsSchema.validate(req.body)
        if(error){
            
            
            return res.status(400).json({
                status:400,
                message:error.details[0].message
            })
        }

    }
    next();
};