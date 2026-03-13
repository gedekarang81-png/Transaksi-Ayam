const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const controller = require("./controllers/ayamController");

const app = express();

app.use(cors());
app.use(bodyParser.json());

/* static file root */
app.use(express.static(__dirname));

/* halaman utama */
app.get("/", (req,res)=>{
res.sendFile(path.join(__dirname,"index.html"));
});

/* API */

app.get("/ayam",controller.getAyam);

app.post("/tambah",controller.tambahAyam);

app.put("/edit/:id",controller.editAyam);

app.delete("/hapus/:id",controller.hapusAyam);

app.post("/jual",controller.jualAyam);

app.get("/transaksi",controller.getTransaksi);

app.get("/total",controller.getTotal);

app.delete("/reset",controller.resetTransaksi);

app.listen(3000,()=>{
console.log("Server berjalan di http://localhost:3000");
});