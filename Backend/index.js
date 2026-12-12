let express = require('express');//import express module
let cors = require('cors');//import cors middleware
let userRoute = require('./Routing/userRouting');//import user routing
let productRoute = require('./Routing/productRouter');//import product routing
let cartRoute = require('./Routing/cartRouter');//import cart routing
let database = require('./Config/DB');//import database connection
var env = require("dotenv");
var port = 3000;//set port number
env.config();
let server = express();//create express server
server.use(express.json());
database();
server.use(cors({
    origin:'http://localhost:5173',//allow requests from this origin
    credentials:true,//allow credentials
}));
server.use('/auth',userRoute);//import user routing
server.use('/product',productRoute);//import product routing
server.use('/cart',cartRoute);

server.listen(port, () => {//log message
    console.log("Server is running on port " + port);//log message
});
