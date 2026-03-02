const userModel = require("../models/userModel");
const bcrypt=require("bcryptjs")

//GET USER INFO
const getuserController=async (req,res)=>{
    try{
        
    // res.status(200).send('User Data');
    // console.log(req.user.id)
         const user=await userModel.findById(req.user.id)
         if(!user){
            return res.status(404).send({
            sucess:false,
            message:'user not found'
            })
         }
         //hide psw
         user.Password=undefined;
         res.status(200).send({
            sucess:true,
            message :"User get sucesfully"
         })

    }
    catch(error){
        console.log(error)
        res.status(500).json({
            message:error.message
        })
    }
}


const updateUserController=async(req,res)=>{
    try{
        const user=await userModel.findById(req.user.id)
        if(!user){
            return res.status(500).send({
                sucess:false,
                message:"User not found"
            })
        }
        const {userName,Phone,Address}=req.body

        if(userName) user.userName=userName
        if(Phone)user.Phone=Phone
        if(Address)user.Address=Address

        //save
        await user.save()
        res.status(200).send({
            sucess:true,
            message :"updated sucesfully"
        })
    }    catch(error){

        console.log(error)
        return req.status(500).json({
            sucess:false,
            message :error.message
        })
    }


}
const updatePasswordController =async(req,res)=>{
try{
    const user=await userModel.findById(req.user.id)
    //validation
    if(!user){
        return req.status(404).send({
            sucess:false,
            message:'User not Found'
        })
    }
    //get data from user
    const {oldPassword,newPassword}=req.body
    if(!oldPassword || !newPassword){
        return res.status(500).send({
            sucess:false,
            message :'please provide new or old password'
        })
    }
    const isMatch=await bcrypt.compare(oldPassword,user.Password);
    if(!isMatch){
        return res.status(500).send({
            sucess:false,
            message:'invalid old password'
        })
    }
   //hashing password
   var salt=bcrypt.genSaltSync(10);
   const hashedPassword=await bcrypt.hash(newPassword,salt);
   user.Password=hashedPassword;
   await user.save();
   return res.status(200).send({
    secess:true,
    message:'password updated sucessfully'
   })
}catch(error){
    console.log(error)
    return req.status(500).send({
        sucess:false,

        message:error.message

          
    })
}

}

const resetPasswordController=async(req,res)=>{
    try{
        const {Email,newPassword,Answer}=req.body
        if(!Email||!newPassword||!Answer){
            return res.status(500).send({
                sucess:false,
                message:"enter all filed"
            })
        }
        const user=await userModel.findById(req.user.id)
        
        if(!user){
            return res.status(500).send({
               sucess:false,
                message:"user not found"
            })
        }
        //hashing password
        var salt=bcrypt.genSaltSync(10);
        const hashedPassword=await bcrypt.hash(newPassword,salt);        const {Password}=req.body;
        user.Password=hashedPassword
        await user.save()
        res.status(200).send({
            success:true,
            message:"sucessfully updated"
        })

    }
    catch(error){
        console.log(error)
        res.status(500).send({
            sucess:"false",
            message:error.message
        })
    }


}

module.exports={ getuserController,updateUserController,updatePasswordController,resetPasswordController}