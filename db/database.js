const mysql = require("mysql2");

class Database {

constructor(){

this.connection = mysql.createConnection({
host: "localhost",
user: "root",
password: "",
database: "transaksi_ayam"
});

this.connection.connect((err)=>{

if(err){
console.log("Database gagal terkoneksi");
}else{
console.log("Database berhasil terkoneksi");
}

});

}

query(sql, params = []){

return new Promise((resolve,reject)=>{

this.connection.query(sql,params,(err,result)=>{

if(err){
reject(err);
}else{
resolve(result);
}

});

});

}

}

const db = new Database();

module.exports = db;