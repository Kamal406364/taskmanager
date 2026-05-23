const express=require('express');
const cors=require('cors');

const routes=require('./route');
const authRoutes=require('./auth');

const app=express();

app.use(express.json());
app.use(cors());

app.use('/auth', authRoutes);
app.use('/',routes);




app.use('/',routes);

app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});
