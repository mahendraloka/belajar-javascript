// DOM Events

// Menggunakan Event Handler inlineHTML attribute dan element method
// Contoh
const p3 = document.querySelector(".p3");
function ubahWarna(){
    p3.style.backgroundColor = "lightblue";
}
p3.onclick = ubahWarna;

// Menggunakan addEventListener()
const p4 = document.querySelector("section#b p");
p4.addEventListener("click", function(){
    const ul = document.querySelector("section#b ul");
    const liBaru = document.createElement("li");
    const isiLiBaru = document.createTextNode("Ini adalah list baru");
    liBaru.appendChild(isiLiBaru);
    ul.appendChild(liBaru);
});

// Perbedaan Event Handler dan Event Listener
// Event Handler menimpa sedangkan Event Listener menjalankan sekaligus tanpa menimpa