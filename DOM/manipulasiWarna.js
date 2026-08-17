// Tombol ubah warna
const tombolUbahWarna = document.querySelector("#tombolUbahWarna");
tombolUbahWarna.addEventListener("click", function(){
    // document.body.style.backgroundColor = "lightblue";
    // document.body.setAttribute("class", "biru-muda");
    document.body.classList.toggle("biru-muda");
});


// Tombol ubah warna acak
const tombolBaru = document.createElement("button");
const namaTombol = document.createTextNode("Warna Acak");
tombolBaru.appendChild(namaTombol);
tombolBaru.setAttribute("type", "button");
tombolBaru.setAttribute("id", "acakWarna");
tombolUbahWarna.after(tombolBaru);

tombolBaru.addEventListener("click", function(){
    const r = Math.round(Math.random() * 255 + 1);
    const g = Math.round(Math.random() * 255 + 1);
    const b = Math.round(Math.random() * 255 + 1);
    document.body.style.backgroundColor = "rgb("+ r +","+ g +","+ b +")";
});


// Slider
// const sliderMerah = document.querySelector("input[name=sliderMerah]");
// const sliderHijau = document.querySelector("input[name=sliderHijau]");
// const sliderBiru = document.querySelector("input[name=sliderBiru]");

// sliderMerah.addEventListener("input", function(){
//     const r = sliderMerah.value;
//     const g = sliderHijau.value;
//     const b = sliderBiru.value;

//     document.body.style.backgroundColor = "rgb("+ r +", "+ g +", "+ b +")";
// });

// sliderHijau.addEventListener("input", function(){
//     const r = sliderMerah.value;
//     const g = sliderHijau.value;
//     const b = sliderBiru.value;

//     document.body.style.backgroundColor = "rgb("+ r +", "+ g +", "+ b +")";
// });

// sliderBiru.addEventListener("input", function(){
//     const r = sliderMerah.value;
//     const g = sliderHijau.value;
//     const b = sliderBiru.value;

//     document.body.style.backgroundColor = "rgb("+ r +", "+ g +", "+ b +")";
// });

// Cara lain
const sliderMerah = document.querySelector("input[name=sliderMerah]");
const sliderHijau = document.querySelector("input[name=sliderHijau]");
const sliderBiru = document.querySelector("input[name=sliderBiru]");

function ubahWarna (){
    const r = sliderMerah.value;
    const g = sliderHijau.value;
    const b = sliderBiru.value;

    document.body.style.backgroundColor = "rgb("+ r +", "+ g +", "+ b +")";
};

sliderMerah.addEventListener("input", ubahWarna);
sliderHijau.addEventListener("input", ubahWarna);
sliderBiru.addEventListener("input", ubahWarna);


// Mengubah warna dengan gerakan mouse
document.body.addEventListener("mousemove", function(){
    const xPos = Math.round((event.clientX / window.innerWidth) * 255);
    const yPos = Math.round((event.clientY / window.innerWidth) * 255);
    document.body.style.backgroundColor = "rgb("+ xPos +","+ yPos +",100)";
});