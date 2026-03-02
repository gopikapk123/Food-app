const JWT=require('jsonwebtoken')

module.exports= async(req,res,next)=>{

    try{

        const authHeader = req.headers["authorization"];

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).send({
                success: false,
                message: "Unauthorized: No token provided or invalid format",
            });
        }

        const token = authHeader.split(" ")[1];
        
      
        
        JWT.verify(token,process.env.JWT_SECRET,(err,decode)=>{
    if(err){
        res.status(401).send({
            sucess:false,
            message:"un-authorized user"
        })
    }else{
        req.user=decode;
        next();
    }
});
 }
    catch(error){
        console.log(error)
        res.status(500).send({
            sucess:false,
            message:error.message,
            error,
        })
    }
}
