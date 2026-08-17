// POP UP
alert("Hello World");
var nama = prompt("Masukan Nama Anda:");
var greeting = confirm("Apakah Kamu Yakin?");
if (greeting === true){
    alert("Hai Selamat Datang " + nama);
}
else{
    alert("Yaudah sih kalo cancel");
}
