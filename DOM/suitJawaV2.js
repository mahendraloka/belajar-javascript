// Aturan untuk permainan
function pilihanComputer(){
    let comp = Math.random();
    if( comp < 0.34 ) 
        return 'gajah';
    if( comp >= 0.34 && comp < 0.67 ) 
        return 'orang';
    return 'semut';
}
function Rules(comp, player){
    if( player == comp ) return 'SERI!';
    if( player == 'gajah' ) return ( comp == 'orang' ) ? 'MENANG!' : 'KALAH!';
    if( player == 'orang' ) return ( comp == 'gajah' ) ? 'KALAH!' : 'MENANG!';
    if( player == 'semut' ) return ( comp == 'orang' ) ? 'KALAH' : 'MENANG!';
}

//Animasi Random Img Computer
function randomImg(){
    const imgComputer = document.querySelector(".img-computer");
    const gambar = ["gajah", "orang", "semut"];
    let i = 0;
    const waktuMulai = new Date().getTime();
    setInterval(function(){
        if(new Date().getTime() - waktuMulai > 1000){
            clearInterval;
            return;
        }
        imgComputer.setAttribute("src", "img/" + gambar[i++] + ".png");
        if(i == gambar.length) i =0;
    },100)
};

// Event pilihan player
const pilihan = document.querySelectorAll("li img");
pilihan.forEach(function(pil){
    pil.addEventListener("click", function(){
        const pComputer = pilihanComputer();
        const pPlayer = pil.className;
        const hasil = Rules(pComputer, pPlayer);

        randomImg();

        setTimeout(function(){

        const imgPiihanComp = document.querySelector(".img-computer");
        imgPiihanComp.setAttribute("src", "img/" + pComputer + ".png");
        
        const tampilHasil = document.querySelector(".info");
        tampilHasil.innerHTML = hasil;

        },1000)
    });    
});













// const pilihGajah = document.querySelector(".gajah");
// pilihGajah.addEventListener("click", function(){
//     const pComputer = pilihanComputer();
//     const pPlayer = pilihGajah.className;
//     const hasil = Rules(pComputer, pPlayer);
//     const imgPiihanComp = document.querySelector(".img-computer");
//     imgPiihanComp.setAttribute("src", "img/" + pComputer + ".png");
//     const tampilHasil = document.querySelector(".info");
//     tampilHasil.innerHTML = hasil;
// });

// const pilihOrang = document.querySelector(".orang");
// pilihOrang.addEventListener("click", function(){
//     const pComputer = pilihanComputer();
//     const pPlayer = pilihOrang.className;
//     const hasil = Rules(pComputer, pPlayer);
//     const imgPiihanComp = document.querySelector(".img-computer");
//     imgPiihanComp.setAttribute("src", "img/" + pComputer + ".png");
//     const tampilHasil = document.querySelector(".info");
//     tampilHasil.innerHTML = hasil;
// });

// const pilihSemut = document.querySelector(".semut");
// pilihSemut.addEventListener("click", function(){
//     const pComputer = pilihanComputer();
//     const pPlayer = pilihSemut.className;
//     const hasil = Rules(pComputer, pPlayer);
//     const imgPiihanComp = document.querySelector(".img-computer");
//     imgPiihanComp.setAttribute("src", "img/" + pComputer + ".png");
//     const tampilHasil = document.querySelector(".info");
//     tampilHasil.innerHTML = hasil;
// });