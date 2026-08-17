//Manipulasi Array

//1. Menamabah isi array
// let arr = [];
// arr [0] = "Satria";
// arr [1] = "Duta";
// arr [2] = "Mahendraloka";

// console.log(arr);

//2. Menghapus isi array
// let arr = ["Satria", "Duta", "Mahendraloka"];
// arr [1] = undefined;

// console.log(arr);

//3. Menampilkan isi array
// let arr = ["Satria", "Duta", "Mahendraloka", "Gokil"];

// for (i = 0; i < arr.length; i++){
//     console.log("Mahasiswa ke-" + (i+1) + ": " + arr[i]);
// }


//Method pada array

// 1. Join
// let arr = ["Satria", "Duta", "Mahendraloka"];
// console.log(arr.join());

// 2. Push & Pop
// arr.push("Mahendraloka");
// arr.pop();
// console.log(arr.join());

// 3. Unshift & Shift
// let arr = ["Satria", "Duta", "Mahendraloka"];
// arr.unshift("Sir");
// arr.shift();
// console.log(arr.join());


// 4. Splice
//splice(indexAwal, mauDihapusBerapa, elemenBAru1, elemenBaru2,....)
// arr.splice(2, 0, "Ganteng", "Banget");

// 5. Slice
// slice(awal, akhir)
// let arr = ["Satria", "Duta", "Mahendraloka", "Jamal", "Musiala"];
// let arr2 = arr.slice(1,4);

// console.log(arr2.join());

// 6. foreach
//Contoh menggunakan for
// let angka = [1,2,3,4,5,6,7,8];
// let nama = ["Satria", "Duta", "Mahendraloka"];
// for (i = 0; i < angka.length; i++){
//     console.log(angka[i]);
// };

//Contoh menggunakan forEach
//Bisa pakai ini
// angka.forEach(function(e){
//     console.log(e);
// });

//Bisa juga pakai ini
// angka.forEach(e => {
//     console.log(e);
// });

//Contoh jika ingin menggunakan indexnya
// nama.forEach((e,i) => {
//     console.log("Mahasiswa ke- " + i + " adalah " + e);
// });

// nama.forEach(function(e, i){
//     console.log("Mahasiswa ke- " + i + " adalah " + e);
// });

// 7. map
// let angka = [1,2,3,4,5,6,7,8];
// let angka2 = angka.map(e => {
//     return e * 2;
// });

// console.log(angka2.join(" - "));

// 8. Sort
// let angka = [7,3,10,18,,2,5,20,6,1,4,8];
// let nama = ["Satria", "Duta", "Mahendraloka"];
// angka.sort(function(a,b){
//     return a-b;
// })
// console.log(nama.join(" - "));
// nama.sort();
// console.log(nama.join(" - "));
// console.log(angka.join(" - "));

// 9. filter
// Untuk mencari dan hasilnya array
// let angka = [1,2,3,6,4,8,5,9,15,12];
// let angka2 = angka.filter(x => {
//     return x > 5;
// });
// console.log(angka2.join(" - "));

// 10. find
//Hanya mencari 1 saja dan hasilnya tidak array
// let angka = [2,3,5,7,1,9,3];
// let angka2 = angka.find(x =>{
//     return x < 5;
// });
// console.log(angka2);