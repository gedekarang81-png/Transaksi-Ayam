const API="http://localhost:3000";

function formatRupiah(angka){
return "Rp "+Number(angka).toLocaleString("id-ID");
}

function tampilData(){

fetch(API+"/ayam")
.then(res=>res.json())
.then(data=>{

let table=document.getElementById("dataAyam");
table.innerHTML="";

data.forEach(a=>{

table.innerHTML+=`

<tr>

<td>${a.id}</td>

<td><input id="nama${a.id}" value="${a.nama}"></td>

<td><input id="harga${a.id}" type="number" value="${a.harga}"></td>

<td><input id="stok${a.id}" type="number" value="${a.stok}"></td>

<td><input id="jumlah${a.id}" type="number" value="1"></td>

<td>

<button onclick="beli(${a.id})">Beli</button>
<button onclick="edit(${a.id})">Edit</button>
<button onclick="hapus(${a.id})">Hapus</button>

</td>

</tr>

`;

});

});

}

function tambah(){

let nama=document.getElementById("nama").value;
let harga=document.getElementById("harga").value;
let stok=document.getElementById("stok").value;

fetch(API+"/tambah",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({nama,harga,stok})

})
.then(()=>tampilData());

}

function edit(id){

let nama=document.getElementById("nama"+id).value;
let harga=document.getElementById("harga"+id).value;
let stok=document.getElementById("stok"+id).value;

fetch(API+"/edit/"+id,{

method:"PUT",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({nama,harga,stok})

})
.then(()=>tampilData());

}

function hapus(id){

fetch(API+"/hapus/"+id,{method:"DELETE"})
.then(()=>tampilData());

}

function beli(id){

let jumlah=parseInt(document.getElementById("jumlah"+id).value);

fetch(API+"/jual",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({id,jumlah})

})
.then(()=>{
tampilData();
tampilTransaksi();
tampilTotal();
});

}

function tampilTransaksi(){

fetch(API+"/transaksi")
.then(res=>res.json())
.then(data=>{

let table=document.getElementById("dataTransaksi");
table.innerHTML="";

data.forEach(t=>{

table.innerHTML+=`

<tr>

<td>${t.nama_ayam}</td>
<td>${formatRupiah(t.harga)}</td>
<td>${t.jumlah}</td>
<td>${formatRupiah(t.total)}</td>
<td>${t.tanggal}</td>

</tr>

`;

});

});

}

function tampilTotal(){

fetch(API+"/total")
.then(res=>res.json())
.then(data=>{

document.getElementById("totalBelanja").innerText=
formatRupiah(data.total || 0);

});

}

function resetTransaksi(){

fetch(API+"/reset",{method:"DELETE"})
.then(()=>{
tampilTransaksi();
tampilTotal();
});

}

tampilData();
tampilTransaksi();
tampilTotal();