const testUserController =(req,res)=>{
 try{
    res.status(200).send({
        sucess:true,
        message:"This is test API",
        data:"Hello Gopika, this is test API response"
    });

 }catch(error)
{
    console.log('error in test API,error message',error)
}
}

module.exports ={testUserController}