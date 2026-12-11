console.log("Scrip cargando correctamente");

document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    if(verification()){
        alert("Tu cuenta ha sido creada exitosamente");
    }else{
        alert("Error de cuenta creada vuelta intentar");
    }
});

function verification(){
    
 let password = document.getElementById('password');
 let confirmPassword = document.getElementById('confirmPassword');

 let regex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

    if (!regex.test(password.value)) {
        
        
        document.getElementById("matchError").style.display = "none";

        console.error("Error de cuenta vuelva ingresar ");

        return false;
    }

    
if(password.value != confirmPassword.value){
    document.getElementById("matchError").style.display= "block";

    console.error("Error de cuenta vuelva ingresar ");

    return false;   

}else{

    document.getElementById("matchError").style.display = "none";
    
    console.log("Verificacion exitosa")
    return true;
    
}
}

let togglePassword = document.getElementById("togglePassword");
let password = document.getElementById("password");

togglePassword.addEventListener("click", function() {

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }

});

let toggleConfirm= document.getElementById("toggleConfirm");
let confirmPassword = document.getElementById("confirmPassword");

toggleConfirm.addEventListener("click", function() {

    if (confirmPassword.type === "password") {
        confirmPassword.type = "text";
    } else {
        confirmPassword.type = "password";
    }
}); 

function cambiarRegla(id, cumple){
    let regla = document.getElementById(id);

    if (cumple) {
        regla.classList.add("valida");
        regla.classList.remove("invalida");
    }else{
        regla.classList.add("invalida");
        regla.classList.remove("valida");
    }
}

password.addEventListener("input", function(){
    let tieneMayus = /[A-Z]/.test(password.value);
    let tieneMinus = /[a-z]/.test(password.value);
    let tieneNumero = /\d/.test(password.value);
    let tieneEspecial = /[^A-Za-z0-9]/.test(password.value);
    let tieneLargo = password.value.length >= 8;

    cambiarRegla("regMayus", tieneMayus);
    cambiarRegla("regMinus", tieneMinus);
    cambiarRegla("regNumero", tieneNumero);
    cambiarRegla("regEspecial", tieneEspecial);
    cambiarRegla("regLargo", tieneLargo);

    let todoBien = tieneMayus && tieneMinus && tieneNumero && tieneEspecial && tieneLargo;

    if (password.value != "" && !todoBien) {
        password.classList.add("input-error");
       
    }else{
        password.classList.remove("input-error");
       
    }
});

