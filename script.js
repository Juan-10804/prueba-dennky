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
        
        document.getElementById("passError").style.display = "block";
        document.getElementById("matchError").style.display = "none";

        console.error("Error de cuenta vuelva ingresar ");

        return false;
    }

    document.getElementById("passError").style.display = "none";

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

password.addEventListener("input", function(){
    let regexPass =  /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

    if (password.value.length >=8 && !regexPass.test(password.value)) {
        document.getElementById("passError").style.display = "block";
    }else{
        document.getElementById("passError").style.display = "none";
    }
});

