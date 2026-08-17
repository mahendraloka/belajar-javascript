//Pengunaan this

// let a = 20;
// console.log(this.a);

// 1. Menggunakan Function Declaration
// function halo(){
//     console.log(this);
//     console.log("halo");
// }
// this.halo
// this mengembalikan object

// 2. Menggunakan Object Literal
// let obj = {"Duta", 1010101, "Teknik Informatika"};
// obj.halo = function() {
//     console.log(halo);
//     console.log(this);
// }

// obj.halo();
// this mengembalikan object yang bersangkutan

// 3. Menggunakan Constructor
function Halo(){
    console.log(this);
    console.log("Halo");
}

let obj1 = new Halo();
let obj2 = new Halo();
// this mengembalikan object yang baru dibuat