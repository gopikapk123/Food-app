const mongoose=require('mongoose')

//function mongoose connection

const connectDb=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log(`Connected to database: ${mongoose.connection.host}`.bgWhite);
    }
    catch(error){
    console.log(`Error: ${error.message}`.bgRed); // Shows the real error
}
 };
module.exports= {connectDb};