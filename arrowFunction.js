// Arrow Function

// Arrow Function pada this
//Arrow pada this akan mencari ke lexical scope karena tidak punya konsep this
// Tidak semua bisa menggunakan arrow Function

// const Mahasiswa = function(){
//     this.nama = "Satria Duta Mahendraloka";
//     this.umur = 22;
//     this.sayHello = function(){
//         console.log(`Halo, nama saya ${nama}, dan umur saya ${umur} tahun`);
//     }

//     setInterval(() => {
//         console.log(this.umur++);
//     },500);
// }

// const duta = new Mahasiswa();


// Contoh implementasi arrow function this
const box = document.querySelector(".box");
box.addEventListener("click", function(){
    this.classList.toggle("size");
    setTimeout(() => {
        this.classList.toggle("caption");
    }, 600);
});