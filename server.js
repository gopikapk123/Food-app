const express=require('express');
const app= express();
const colors=require("colors");
const cors=require('cors');
const morgan=require('morgan');
const dotenv=require('dotenv');
const { connectDb } = require('./config/db');


dotenv.config();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


//db connection
connectDb();

//importing all routs
app.use("/api/v1/test",require('./routes/testRoute')); 
app.use("/api/v1/auth",require('./routes/authRoute'));
app.use("/api/v1/User",require('./routes/userRoute'));


app.get("/",(request,response)=>{
   return response.status(200).send('hello world gopika')
}

);
 
const PORT =process.env.PORT;
app.listen(PORT,()=>{
    console.log(`server is running on ${PORT} `.white.bgMagenta);
});
