//DOM Manipulation

// {Manipulasi Element}

// 1. Menggunakan element.innerHTML
// const judul = document.getElementById("judul");
// judul.innerHTML = "Judul ini diganti Duta";

// const sectionA = document.querySelector("section#a");
// sectionA.innerHTML = "Ini diganti isinya jadi begini";

// 2. Menggunakan element.style
// const judul = document.querySelector("#judul");
// judul.style.backgroundColor = "lightblue";

// 3. Menggunakan element.setAttribute()
// Untuk mengelola attribute ada beberapa contohnya 
// a. element.getAttribute()
// b. element.setAttribute()
// c. element.removeAttribute()
// const judul = document.querySelector("#judul");
// judul.setAttribute("name", "duta");

// 4. Menggunakan element.classList
// Pada classList ada banyak contohnya
// a. element.classList.add()
// b. element.classList.remove()
// c. element.classlIst.toggle() => kalau belum ada classnya tambahkan, kalau sudah ada hapus
// d. element.classList.item() => mencari class ke berapa dalam 1 element (1 elemen bisa mempunyai banyak class)
// e. element.classList.contains() => mencari apakah kelas itu ada di element tersebut
// f. element.classList.replace() => mengganti class (penggunaannya element.classList.replace("class awal", "class pengganti"))
// const p2 = document.querySelector(".p2");
// p2.classList.add("label");



// {Manipulasi Node}

// 1. document.createElement()
// 2. document.createTextNode()
// 3. node.appendChild() => Untuk menyimpan list item di akhir
// 4. node.insertBefore() => Untuk menyimpan list item di urutan sebelumnya
// 5. parentNode.removeChild()
// 6. parentNode.replaceChild()

//Membuat element baru (menggunakan node.appendChild())
const pBaru = document.createElement("p");
//Membuat untuk diisikan ke element
const isiPBaru = document.createTextNode("Ini paragraph baru");
//Simpan isi teks ke element
pBaru.appendChild(isiPBaru);
//Simpan pBaru di section a
const sectionA = document.getElementById("a");
sectionA.appendChild(pBaru);

//Menyisipkan elemen baru (menggunakan node.insertBefore())
//Buat elemennya dulu
const liBaru = document.createElement("li");
//Buat isi elemennya
const isiLiBaru = document.createTextNode("Ini isi element list baru");
//Simpan isi li ke liBaru
liBaru.appendChild(isiLiBaru);
//Tentukan tempat yang dituju
const ul = document.querySelector("section#b ul");
const li2 = ul.querySelector("li:nth-child(2)");
//Masukan liBaru ke tempat yang dituju
ul.insertBefore(liBaru, li2);


//Menghapus child
const link = document.getElementsByTagName("a")[0];
sectionA.removeChild(link);

//Replace child
const sectionB = document.getElementById("b");
const p4 = sectionB.getElementsByTagName("p")[0];
//Membuat node untuk menggantikan yang ingin diganti
const h2Baru = document.createElement("h2");
const teksH2Baru = document.createTextNode("Ini isi Paragraph 4 baru");
h2Baru.appendChild(teksH2Baru);
//Replace
sectionB.replaceChild(h2Baru, p4);


//Styling node yang ditambahkan
h2Baru.style.backgroundColor = "lightgreen";
pBaru.style.backgroundColor = "lightgreen";
liBaru.style.backgroundColor = "lightgreen";