// Hapus card
// const divContainer = document.querySelector(".container");
// const hapusCard = document.querySelector(".close");
// const divCard = document.querySelector(".card");
// hapusCard.addEventListener("click", function(){
//     divContainer.removeChild(divCard);
// });



// DOM Traversal
// DOM Traversal Method
// - parentNode
// - parentElement
// - nextSibling
// - nextElementSibling
// - previousSibling
// - previousElementSibling

// Contoh penggunaan DOM Traversal
// const nama = document.querySelector(".nama");
// console.log(nama.nextElementSibling.nextElementSibling);

// Contoh studi kasus
// const close = document.querySelectorAll(".close");

// for(let i = 0; i < close.length; i++){
//     close[i].addEventListener("click", function(e){
//         // close[i].parentElement.style.display = "none";
//         e.target.parentElement.style.display = "none";
//     });
// }

// atau bisa juga pakai ini
// close.forEach(function(el) {
//     el.addEventListener("click", function(e){
//         e.target.parentElement.style.display = "none";
//         //Contoh penggunaan prevent default fungsinya untuk menghilangkan style bawaan(mengubah span menjadi a dulu)
//         e.preventDefault();
//         // Stop perambatan bubble
//         e.stopPropagation();
//     });
// });

// Event Bubbling
// Jika kita punya event di tombol close maka event di card juga akan dijalankan karena close bagian dari card
// Ambil cardnya
// const cards = document.querySelectorAll(".card");
// cards.forEach(function(card){
//     card.addEventListener("click", function(e){
//         alert("ok");
//     });
// });

// Memanfaatkan domTraversal 
// Agar saat menambahkan card baru melalui html browser tetap akan jalan closenya
const container = document.querySelector(".container");
container.addEventListener("click", function(e){
    if(e.target.className == "close"){
        e.target.parentElement.style.display = "none";
    }
});