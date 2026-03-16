const express=require('express');
const app=express();

const dotenv =require('dotenv');
const path =require('path');


const cors = require('cors');

const connectdatabase=require('./config/connetdatabase')
dotenv.config({path : path.join(__dirname , 'config', 'config.env')})



//-------edhu thhan routes 
const products =require('./routes/product');
const orders =require('./routes/order');


connectdatabase();

app.use(express.json());



app.use(cors());

app.use('/api/v1/',products);
app.use('/api/v1/',orders);

app.listen(process.env.PORT,()=>{
    console.log(`server listen to port ${process.env.PORT} in ${process.env.NODE_ENV}`)
});


