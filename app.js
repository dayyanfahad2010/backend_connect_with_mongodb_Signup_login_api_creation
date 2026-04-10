import express from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import { Users } from './models/users.js';

const app = express();
dotenv.config();
app.use(express.json());
const PORT = process.env.PORT;

const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTION_STRING);
        console.log("DB Connected");
        
    } catch (error) {
        console.log(error.message);
    }
};
app.get('/users',async (req,res)=>{
    try {
        const Data =await Users.find();
        res.json({
            status: 200,
            message: "User Fetch ",
            data: Data
        })
    } catch (error) {
        res.json({
            status: 400,
            message:error.message
        })
    }
})
app.post('/login',async (req,res)=>{
    try {
        const {email,password} =req.body;
        const Data =await Users.find({email ,password});
        if(Data.length === 0){
            res.json({
                status: 400,
                message: "No User Found",
                data: Data
            });
            return
        }
        res.json({
            status: 200,
            message: "Login Successfully ",
            data: Data
        })
    } catch (error) {
        res.json({
            status: 400,
            message:error.message
        })
    }
})
app.post('/signup',async (req, res)=>{
    try {
        const bodyReq =req.body
        console.log(bodyReq);

        const user =new Users(bodyReq);
        await user.save();
        res.json({
            status: 200,
            message: "User Added Successfully"
        })
        
    } catch (error) {
        res.json({
            status: 400,
            message:error.message
        })
        
    }
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
    connectDB();
})