const mysql = require('mysql2')

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "retail_store",
  socketPath: "/Applications/XAMPP/xamppfiles/var/mysql/mysql.sock",
});

connection.connect((err)=>{
    if(err){
        console.log(err);
        
    }else{
        console.log("database connceted");
        
    }
})

module.exports = connection