const express=require('express');
const router=express.Router();
const db=require('./db');

const app=express();

const routes=require('./route');
const authRoutes=require('./auth');

app.use(express.json());
app.use('/auth', authRoutes);


app.use('/',routes);

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});
