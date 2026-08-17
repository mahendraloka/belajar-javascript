// Destructuring Variable / Assignment

// Destructuring Array
// const perkenalan = ['Halo', 'nama', 'saya', 'duta'];
// const [salam, satu, dua, nama] = perkenalan;

// Skipping items
// const [salam, , , nama] = perkenalan;
// console.log(dua);

// Swap
// let a = 1;
// let b = 2;
// console.log(a);
// console.log(b);
// [a, b] = [b, a];
// console.log(a);
// console.log(b);

// Return value pada function
// function coba(){
//     return [1, 2];
// }

// const [a, b] = coba();
// console.log(a);

// Rest Parameter
// Jika yang di rest adalah object maka akan menjadi object bukan array
// Menampung isi array sisanya di array baru bernama values
// const [a, ...values] = [1, 2, 3, 4, 5];
// console.log(a);
// console.log(values);


// Destructuring Object
// const mhs = {
//     nama: 'Satria Duta Mahendraloka', 
//     umur: 22
// }

// const {nama, umur} = mhs;
// console.log(umur)

// Assigment tanpa deklarasi object
// ({nama, umur} = {nama: 'Satria Duta Mahendraloka', umur: 22});
// console.log(nama);

// Assign ke variable baru
// const mhs = {
//     nama: 'Satria Duta Mahendraloka', 
//     umur: 22
// }

// const {nama: n, umur:u} = mhs;
// console.log(n)


// Memberikan nama baru dan assign ke variable baru
// const mhs = {
//     nama: 'Satria Duta Mahendraloka', 
//     umur: 22,
//     email: 'duta@gmail.com'
// }

// const {nama: n, umur: u, email: e = 'default.gmail.com'} = mhs;
// console.log(e)


// Mengambil field pada object, setelah dikirim sebagai parameter untuk function
// const mhs = {
//     id: 123,
//     nama: 'Satria Duta Mahendraloka', 
//     umur: 22,
//     email: 'duta@gmail.com'
// }
// function getIdmhs({id}){
//     return id;
// }

// console.log(getIdmhs(mhs));

// Destructuring Function
// Jika menggunakan array penulisannya harus urut, jika object bisa bebas urutannya

// function kalkulasi(a, b){
//     return {
//         tambah: a + b,
//         kurang: a- b,
//         kali: a * b,
//         bagi: a / b
//     }
// }

// const {kurang, tambah, bagi, kali} = kalkulasi(2, 3);
// console.log(kurang);

// Destructuring function argument
const mhs1 = {
    nama: 'Satria Duta Mahendraloka',
    umur: 22,
    email: 'duta@gmail.com'
}

function cetakMhs({nama, umur}){
    return `Halo nama saya ${nama} dan saya berumur ${umur}`;
}

console.log(cetakMhs(mhs1));