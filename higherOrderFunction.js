// Higher Order Function

// Filter
const angka = [-1, 8, 9, 1, 4, -5, -4, 3, 2, 9];

// mencari angka >=3
// menggunakan for
// const newAngka = [];
// for(let i = 0; i < angka.length; i++){
//     if( angka[i] >= 3){
//         newAngka.push(angka[i]);
//     }
// }

// console.log(newAngka);



// menggunakan filter
const newAngka = angka.filter(a => a >= 3);

console.log(newAngka);

// menggunakan map
const angkaKaliDua = angka.map(a => a * 2);

console.log(angkaKaliDua);

// menggunakan reduce
// reduce menjumlahkan atau menggabungkan seluruh elemen pada array
const gabungAngka = angka.reduce((accumulator, currentValue) => accumulator + currentValue);

console.log(gabungAngka);

// menggunakan method chaining
// jika menggunakan chaining menggabungkannya memakai ". (titik)"
const chainMethod = angka.filter(a => a > 5) //mencari angka yang lebih besar dari 5
    .map(a => a * 3) // mengalikan angka hasil filter
    .reduce((accumulator, currentValue) => accumulator + currentValue); //jumlahkan angkahasil map

console.log(chainMethod);