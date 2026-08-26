import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import {config} from 'dotenv';
import VervanaRouter from './Routes/vervana.js';

config({path:'./.env'});

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGODB_URI,{
    dbName:'Vervana'
}).then(()=>{
    console.log("Connected to MongoDB");
}).catch((err)=>console.log(err))


app.get('/',(req,res)=>{
    res.json({
        message:"Welcome to Pravah",
        success : true,
    })
})

app.use('/api/vervana',VervanaRouter);


app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});

