const Ayam = require("../models/Ayam");
const Transaksi = require("../models/Transaksi");

const ayam = new Ayam();
const transaksi = new Transaksi();

exports.getAyam = async(req,res)=>{

const data = await ayam.getAll();
res.json(data);

};

exports.tambahAyam = async(req,res)=>{

const {nama,harga,stok} = req.body;

await ayam.insert(nama,harga,stok);

res.send("Ayam berhasil ditambah");

};

exports.editAyam = async(req,res)=>{

const id = req.params.id;
const {nama,harga,stok} = req.body;

await ayam.update(id,nama,harga,stok);

res.send("Ayam berhasil diupdate");

};

exports.hapusAyam = async(req,res)=>{

const id = req.params.id;

await ayam.delete(id);

res.send("Ayam berhasil dihapus");

};

exports.jualAyam = async(req,res)=>{

const {id,jumlah} = req.body;

let data = await ayam.find(id);

let a = data[0];

if(a.stok < jumlah){

res.send("Stok tidak cukup");
return;

}

let total = a.harga * jumlah;
let sisa = a.stok - jumlah;

await transaksi.insert(a.nama,a.harga,jumlah,total);

await ayam.update(id,a.nama,a.harga,sisa);

res.send("Transaksi berhasil");

};

exports.getTransaksi = async(req,res)=>{

const data = await transaksi.getAll();
res.json(data);

};

exports.getTotal = async(req,res)=>{

const data = await transaksi.getTotal();
res.json(data[0]);

};

exports.resetTransaksi = async(req,res)=>{

await transaksi.reset();

res.send("Transaksi berhasil direset");

};