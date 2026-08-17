var item = prompt("Masukkan nama makanan / minuman yang :  \n (contoh : daging, susu, burger, nasi, roti)");

// menggunakan break 
switch (item){
    case "nasi" :
        alert("anda memasukan nama makanan / minuman sehat");
        break;
    case "daging" :
        alert("anda memasukan nama makanan / minuman yang sehat");
        break;
    case "susu" :
        alert("anda memasukan nama makanan / minuman yang sehat");
        break;
    case "roti" :
        alert("anda memasukan nama makanan / minuman ang sehat");
        break;
    case "burger" :
        alert("anda memasukan nama makanan yang tidak sehat");
        break;
    default :
        alert("anda memasukan nama makanan / minuman yang salah");
        break;
}

// tanpa break
switch (item){
    case "nasi" :
    case "daging" :
    case "susu" :
        alert("anda memasukan nama makanan / minuman yang sehat");
        break;
    case "roti" :
    case "burger" :
        alert("anda memasukan nama makanan yang tidak sehat");
        break;
    default :
        alert("anda memasukan nama makanan / minuman yang salah");
        break;
}