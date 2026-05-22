const mysql=require("mysql2");

const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Vimalkamal@406364",
    database:"task_manager"
});

db.connect((err)=>{
    if(err){
        console.error("Error connecting to the database:", err);
    }else{
        console.log("Connected to the database successfully!");
    }
})

module.exports=db;
