// function init(){
//     let nama = "Duta";
//     function tampilNama(){
//         console.log(nama);
//     }
//     tampilNama();
// }
// init();



// Closure
function ucapkanSalam(waktu){
    return function(nama){
        console.log(`Halo ${nama}, Selamat ${waktu}, semoga harimu menyenangkan`);
    }
}

let selamatPagi = ucapkanSalam("Pagi");
let selamatSiang = ucapkanSalam("Siang");
let selamatMalam = ucapkanSalam("Malam");

selamatPagi("Duta");



// Contoh lain Closure
let add = (function(){
    let counter = 0;
    return function(){
        return ++counter;
    }
})();

// let a = add();
counter = 100; //Ini tidak akan mengganggu functionnya

console.log(add());
console.log(add());
console.log(add());