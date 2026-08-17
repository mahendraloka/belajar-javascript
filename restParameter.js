// Rest Parameter
// rest paramter harus ada di akhir
// function myFunc(a, ...myArgs){
//     return myArgs;
// }

// console.log(myFunc(1, 2, 3, 4, 5));

// Contoh penggunaan
// function jumlah(...angka){
//     return angka.reduce((a,b) => a + b);
// }

// console.log(jumlah(1, 2, 3, 4, 5));

// Array Destructuting
const kelompok1 = ['duta', 'satria', 'mahendraloka', 'jamal', 'eja'];
const [ketua, wakil, ...anggota] = kelompok1;

console.log(anggota)

// Object Destructuring

// Filtering
function filterBy(type, ...values){
    return values.filter(v => typeof v === type);
}

console.log(filterBy('number', 1, 2, true, false, 'hai', 'duta', 9, 4));