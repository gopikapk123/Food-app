const userModel = require("../models/userModel")
const bcrypt=require('bcryptjs')
const JWT=require('jsonwebtoken')

const registerController=async(req,res)=>{
    try{
        const {userName,Email,Password,Phone,Address,Answer}=req.body
        //validation
        if(!userName||!Email||!Password||!Phone||!Answer){
            return res.status(500).send({
                sucess:false,
                message:'plese enter all filed'
            })
        }
        //check user

        const existing=await userModel.findOne({Email})
        if(existing){
            return res.status(500).send({
               status:false,
               message:'Email already registerd please login'

            })
        }


        //hashing password
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword= await bcrypt.hash(Password,salt)

        //create new user
        const user=await userModel.create({
            userName,
            Email,
            Password:hashedPassword,
            Phone,
            Address,
            Answer
        });
        return res.status(201).send({
            status:true,
            message:"sucessfully registered",
            user,
            
        })
        

    }
    catch(error){
        console.log(error)
        res.status(500).json({
            status:false,
            message:error.message,
            error
        })

    }

}


const loginController = async(req,res)=>{
    try{
        console.log(req.body);
        const{Email,Password}=req.body
        
        //validation
        if(!Email||!Password){
           
            return res.status(500).send({
                status:false,
                message:"please enter the field"
            })
        }
        const user=await userModel.findOne({Email:Email})
        if(!user){
            return res.status(404).send({            
                status:false,
                message:"user not exist"
            })

        
        }
        //check user password//compare password

        const isMatch= await bcrypt.compare(Password,user.Password);
        if(!isMatch){
            return res.status(500).send({
                sucess:false,
                message:"invalid credentials   "
            })
        }
        const token=JWT.sign({ id: user._id },process.env.JWT_SECRET,{
            expiresIn:"7d",
        });
        user.Password=undefined; 
        res.status(200).send({
            status:true,
            message:"Login Sucessful",
            user,
            token,
        })
    
    }
    catch(error){
        console.log(error)
    res.status(500).json({
        status:false,
        message:error.message

    })  }

}
module.exports={ registerController ,loginController}
