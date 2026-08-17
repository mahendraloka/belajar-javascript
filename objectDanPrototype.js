//Mebuat object

//Object Literal
// Tidak efektif untuk object yang banyak
// let mhs1 = {
//     nama : "Duta",
//     umur : 22,
//     nim : 1212121212,
//     alamat : {
//         kota : "Solo",
//         jalan : "Jalan solo 123"
//     }
// }

//Function declaration
//
// function buatObjectMhs(nama, nim, email, jurusan){
//     mhs = {};
//     mhs.nama = nama;
//     mhs.nim = nim;
//     mhs.email = email;
//     mhs.jurusan = jurusan;
 
//     return mhs;
// }
// let mhs3 = buatObjectMhs("Duta", 2020202020, "mhs@gmail.com", "Teknik Informatika");

//Constructor
// function Mahasiswa(nama, nim, email, jurusan){
//     this.nama = nama;
//     this.nim = nim;
//     this.email = email;
//     this.jurusan = jurusan;
// }

// let mhs4 = new Mahasiswa("Satria", 19898989, "mhs@gmail.com", "Teknik Informatika");

//object.create
// const methodMahasiswa = {
//     makan: function(porsi){
//         this.energi += porsi;
//         console.log(`Selamat makan ${this.nama}`);
//     },
//     main: function(jam){
//         this.energi -= jam;
//         console.log(`Selamat main ${this.nama}`);
//     },
//     tidur: function(jam){
//         this.energi += jam * 2;
//         console.log(`Selamat tidur ${this.nama}`);
//     }
// }

// function Mahasiswa(nama, energi){
//     let mahasiswa = Object.create(methodMahasiswa);
//     mahasiswa.nama = nama;
//     mahasiswa.energi = energi;
    
//     return mahasiswa;
// }

// prototype()
function Mahasiswa(nama, energi){
    this.nama = nama;
    this.energi = energi;
}

Mahasiswa.prototype.makan = function(porsi){
    this.energi += porsi;
    return `Halo ${this.nama}, selamat makan`;
}

Mahasiswa.prototype.main = function(jam){
    this.energi -= jam;
    return `Selamat bermain ${this.nama}`
}

Mahasiswa.prototype.tidur = function(jam){
    this.energi += jam * 2;
    return `Selamat tidur ${this.nama}`
}

let duta = new Mahasiswa("Duta", 10);
let satria = new Mahasiswa("Satria", 20); 