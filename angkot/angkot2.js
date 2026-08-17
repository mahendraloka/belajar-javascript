// Gabungan pengulangan menggunakan while dan for
var noAngkot = 1;
var jmlAngkot = 10;
var angkotBeroperasi = 9;

while(noAngkot <= angkotBeroperasi){
    console.log("Angkot no. " + noAngkot + " beroperasi dengan baik.");
    noAngkot++;
}

for(noAngkot = angkotBeroperasi + 1; noAngkot <= jmlAngkot; noAngkot++){
    console.log("Angkot no. " + noAngkot + " sedang tidak beroperasi.");
}