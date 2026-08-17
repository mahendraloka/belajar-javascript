const container = document.querySelector(".container");
const jumbo = document.querySelector(".jumbo");
const thumbs = document.querySelectorAll(".thumb");


container.addEventListener("click", function(e){
    // Klik thumb
    if(e.target.className == "thumb"){
        // Replace src class jumbo dengan e.target(thumb)
        jumbo.src = e.target.src;
        //Menambah efek fade
        jumbo.classList.add("fade");
        //Menghikangkan efek fade dengan timeout
        setTimeout(function(){
            jumbo.classList.remove("fade");
        }, 500);

        //setiap thumb yang lain di klik efek opacitynya hilang
        thumbs.forEach(function(thumb){
            // if(thumb.classList.contains("active")){
            //     thumb.classList.remove("active");
            // }
            thumb.className = "thumb";
        });

        //Memberi efek opacity ke thumb yang di klik
        e.target.classList.add("active");
    }
});