const mongoose = require('mongoose');

//schema
const userSchema=new mongoose.Schema({
    userName:{
        type:String,
        required:[true, "User name is required"]
    },
    Email:{
        type:String,
        required:[true,"Email is required"],
        unique:true,
    },
    Password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[6,"Password must be at least 6 characters long"]

    },
    Address:{
        type:Array,
    },
    Phone:{
        type:String,
        required:[true,"Phone number is required"],
        
    },
    usertype:
    {
        type:String,
        // required:[true,"User type is required"],
        default:'client',
        enum:['client','admin','vendor','driver']
    },
    Profile:{
        type:String,
        default:"https://cdn-icons-png.flaticon.com/512/5987/5987424.png"

    },
    Answer:{
        type:String,
        required:[true,"user is required"]


    }

},{timestamps:true})

//export
module.exports=mongoose.model('user',userSchema);