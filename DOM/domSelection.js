//DOM Selection

//document.getElementById() => element => lebih baik digunakan jika yang dicari menggunakan id
const judul = document.getElementById("judul");
judul.style.color = "blue";
judul.style.backgroundColor = "grey";
judul.innerHTML = "Satria Duta Mahendraloka";

//document.getElementsByTagName() = > HTMLCollections
const p = document.getElementsByTagName("p");
for(let i = 0; i < p.length; i++){ 
    p[i].style.backgroundColor = "lightblue";
}
//Merubah HTML Collection menjadi array (mengambil index ke i)
const h1 = document.getElementsByTagName("h1")[0];
h1.style.fontSize = "30px";

//document.getElementsByClassName() => HTMLCollection => lebih baik digunakan jika yang dicari menggunakan class
const p1 = document.getElementsByClassName("p1")[0];
p1.innerHTML = ("Ini di rubah dari javascript");

//querySelector() digunakan jika tidak ingin mengubah html untuk menambahkan id dan class
//document.querySelector() => element 
const p4 = document.querySelector("#b p");
p4.style.color = "green";

const li2 = document.querySelector("section#b ul li:nth-child(2)");
li2.style.backgroundColor = "orange";

//document.querySelectorAll() => nodeList
const pall = document.querySelectorAll("p");
for (i = 0; i < pall.length; i++){
    pall[i].style.backgroundColor = "red";
}

//contoh jika mengubah root Nodenya => contoh mengambil pada section dengan id: b
const sectionB = document.querySelector("section#b");
const p5 = sectionB.getElementsByTagName("p")[0];
p5.style.backgroundColor = "lightblue";