const mhs = ['satria', 'duta', 'mahendraloka'];

// Pengulangan (Looping menggunakan for)
// for(var nilaiAwal = 1; nilaiAwal <= 10; nilaiAwal++){
//     console.log("Hello World! " + nilaiAwal + "x");
// }

// menggunakan for each
// forEach() khusus untuk array
mhs.forEach(m => {console.log(m)});

// menggunakan for ..of 
// for ..of digunakan untuk (inumarable)
for(const m of mhs){
    console.log(m);
}

mhs.forEach((m, i) => {
    console.log(`${m} adalah mahasiswa ke ${i + 1}`);
})

for (const [m, i] of mhs.entries()){
    console.log(`${m} adalah mahasiswa ke ${i + 1}`);
}

// Nodelist
const liNama = document.querySelectorAll(".nama");
// liNama.forEach(n => console.log(n.textContent));
for(n of liNama){
    console.log(n.innerHTML);
}

// Arguments
function jumlahAngka(){
    let jumlah = 0;
    for(a of arguments){
        jumlah += a;
    }
    return jumlah;
}

console.log(jumlahAngka(1, 2, 3, 4, 5));

// for ..in
// digunakan untuk object (enumarable)
const mahasiswa = {
    nama: 'Satria Duta Mahendraloka',
    umur: 22,
    email: 'duta@gmail.com'
}

for (o in mahasiswa){
    console.log(o);
}