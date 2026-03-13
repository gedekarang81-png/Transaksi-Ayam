const db = require("../db/database");

class Ayam {

async getAll(){
return await db.query("SELECT * FROM ayam");
}

async find(id){
return await db.query(
"SELECT * FROM ayam WHERE id=?",
[id]
);
}

async insert(nama,harga,stok){

return await db.query(
"INSERT INTO ayam (nama,harga,stok) VALUES (?,?,?)",
[nama,harga,stok]
);

}

async update(id,nama,harga,stok){

return await db.query(
"UPDATE ayam SET nama=?,harga=?,stok=? WHERE id=?",
[nama,harga,stok,id]
);

}

async delete(id){

return await db.query(
"DELETE FROM ayam WHERE id=?",
[id]
);

}

}

module.exports = Ayam;