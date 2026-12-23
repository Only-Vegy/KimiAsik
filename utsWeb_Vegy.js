document.addEventListener("DOMContentLoaded", function () {
    var tombolMenu = document.querySelector(".menu-toggle");
    var navbar = document.getElementById("menuNavigasi");

    if (!tombolMenu || !navbar) {
        return;
    }

    function tutupMenu() {
        navbar.classList.remove("active");
        tombolMenu.setAttribute("aria-expanded", "false");
    }

    tombolMenu.addEventListener("click", function (event) {
        event.stopPropagation();
        var terbuka = navbar.classList.toggle("active");
        tombolMenu.setAttribute("aria-expanded", terbuka ? "true" : "false");
    });

    navbar.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", tutupMenu);
    });

    document.addEventListener("click", function (event) {
        if (!navbar.classList.contains("active")) {
            return;
        }
        if (!navbar.contains(event.target) && !tombolMenu.contains(event.target)) {
            tutupMenu();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && navbar.classList.contains("active")) {
            tutupMenu();
            tombolMenu.focus();
        }
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 860) {
            tutupMenu();
        }
    });
});

function validasi(dataform){
    if (dataform.nama.value == ""){
        alert("Data nama belum diisi");
        dataform.nama.focus();
        return(false);
    }
    if (dataform.nomorhp.value == ""){
        alert("Data nomor HP belum diisi");
        dataform.nomorhp.focus();
        return(false);
    }
    if (dataform.email.value == ""){
        alert("Data email belum diisi");
        dataform.email.focus();
        return(false);
    }
    if (dataform.pesan.value == ""){
        alert("Pesan tidak boleh kosong");
        dataform.nomorhp.focus();
        return(false);
    }
    if (isNaN(dataform.nomorhp.value)){
        alert("Nomor HP harus berupa angka");
        dataform.nomorhp.focus();
        return(false);

    }
    else{
        var syaratemail = dataform.email.value;
        posisisAt = syaratemail.indexOf("@");
        posisiTitik = syaratemail.lastIndexOf(".");
        if (posisisAt < 1 || (posisiTitik - posisisAt < 2)){
            alert("Alamat email belum benar");
            dataform.email.focus();
            return(false);
        }
    }

    setTimeout(function(){
        dataform.reset();
    }, 1000); 
    
    return alert("Pesan Terkirim");
}
