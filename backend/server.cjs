const express = require("express")
const cors = require("cors")

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);


const mongoose = require("mongoose")
require("dotenv").config();

const {randomUUID} = require("crypto")
const app = express();

//middlewares

app.use(cors());
app.use(
    express.json()
)




//routes

const productRoutes = require("./routes/productRoutes");

app.get("/",(req,res)=>{
    res.send("API is working")
})

app.use("/products",productRoutes);



//server

mongoose.connect(process.env.MONGO_URI)
.then(()=>{

    console.log("MongoDB Connected");

    app.listen(3001,()=>{
        console.log("PORT no. is 3001");
    })
    
})
.catch((err)=>{
    console.log("MongoDB connection failed", err);
})
