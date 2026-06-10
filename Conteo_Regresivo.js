var segundos;
var contador;

function iniciarCuenta(){

    segundos =
    parseInt(document.getElementById("segundos").value);

    contador =
    document.getElementById("contador");

    if(segundos <= 0){

        contador.innerHTML =
        "Ingrese un número mayor que 0";

    }
    else{

        cuentaRegresiva();

    }

}

function cuentaRegresiva(){

    contador.innerHTML = segundos;

    if(segundos > 0){

        segundos--;

        setTimeout(cuentaRegresiva,1000);

    }
    else{

        contador.innerHTML =
        "¡LANZAMIENTO!";

    }

}