//Latihan 1
var str = "";
for (var i = 10; i > 0; i--){
    for (var j = 0; j < i; j++){
        str += "*";
    }
    str += "\n";
}

//Latihan 2
var str1 = "";
for (var i = 0; i < 10; i++){
    for (var j = 0; j < i; j++){
        str1 += "*";
    }
    str1 += "\n";
}

//Latihan 3 menggunakan for
var str2 = "";
var n = 10;

for (var i = 1; i < n; i++){
    //Untuk spasi
    for (var j = 0; j < n - i; j++){
        str2 += " ";
    }
    for (var k = 0; k < i; k++){
        str2 += "*"
    }
    str2 += "\n";
}

//Latihan 4
var str3 = " ";
var n = 10;

for (var i = 1; i < n; i++){
    //Untuk spasi
    for (var j = n; j > n - i; j--){
        str3 += " ";
    }
    //Untuk bintang
    for (var k = n; k > i; k--){
        str3 += "*"
    }
    str3 += "\n";
}

//Latihan 5 menggunakan if else
var str4 = "";
var tinggi = 10;

for (var i = 1; i <= tinggi; i++){
    for (var j = 1; j <= (2 * tinggi - 1); j++ ){
        //Untuk Logika Kondisi bintang dicetak hanya di area tengah berbentuk segitiga
        if (j >= tinggi - (i - 1) && j <= tinggi + (i - 1)){
            str4 += "*"; 
        }else{
            str4 += " ";
        }
    }
    str4 += "\n";
}

//Latihan 6 menggunakan modulo % dan if-else
var str5 = "";
var ukuran = 8;

for (var i = 0; i < ukuran; i++){
    for (var j = 0; j < ukuran; j++){
        if ((i + j) % 2 === 0){
            str5 += "#";
        }else{
            str5 += " ";
        }
    }
    str5 += "\n";
}

//Latihan 7 membuat segitiga pascal
var barisPascal = 10;
var strPascal = "";

for(var i = 0; i < barisPascal; i++){
    //Mencetak spasi agar terlihat seperti piramida
    for(var spasi = 0; spasi < barisPascal - i; spasi++){
        strPascal += " ";
    }

    var angka = 1; //Angka pertama di setiap baris selalu 1

    //Hitung dan cetak angka Pascal
    for (var j = 0; j <= i; j++){
        strPascal += angka + " ";
        //Rumus matematikanya untuk mendapatkan angka berikutnya pada baris yang sama
        angka = angka * (i - j) / (j + 1);
    }
    strPascal += "\n";
}

console.log(strPascal);

