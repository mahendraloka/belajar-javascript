function hitungVolumeDuaKubus(a,b){
    return a * a * a + b * b * b;
}

var a = prompt("Masukkan sisi Kubus 1: ");
var b = prompt("Masukkan sisi kubus 2: ");
var hasil = hitungVolumeDuaKubus(a,b);

alert("Total volume kubusnya adalah " + hasil);