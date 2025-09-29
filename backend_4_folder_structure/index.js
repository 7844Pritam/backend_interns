import express from 'express';
import db from './src/config/db.js'
import authController from './src/controllers/authControllers.js';
import authRoutes from './src/routes/authRoutes.js'

const app = express();

// app.get("/",authController)

// app.post("/login",(req,res)=>{
//   res.json({name:"hello"});
// })

app.use('/auth',authRoutes);



app.listen(3000,()=>{
    console.log("Server is running on 3000")
})


