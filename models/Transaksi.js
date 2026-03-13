const db = require("../db/database");

class Transaksi {

async insert(nama,harga,jumlah,total){

return await db.query(
"INSERT INTO transaksi (nama_ayam,harga,jumlah,total) VALUES (?,?,?,?)",
[nama,harga,jumlah,total]
);

}

async getAll(){

return await db.query(
"SELECT * FROM transaksi ORDER BY tanggal DESC"
);

}

async getTotal(){

return await db.query(
"SELECT SUM(total) as total FROM transaksi"
);

}

async reset(){

return await db.query("TRUNCATE TABLE transaksi");

}

}

module.exports = Transaksi;