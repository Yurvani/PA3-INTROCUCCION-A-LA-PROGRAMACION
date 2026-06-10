var numero;
var resultado;
var tabla;

function generar(){

    numero = parseInt(document.getElementById("numero").value);

    resultado = document.getElementById("resultado");

    if(numero >= 1 && numero <= 12){

        tabla = "";

        for(var i = 1; i <= 12; i++){

            tabla = tabla + numero + " x " + i +
            " = " + (numero * i) + "<br>";

        }

        resultado.innerHTML = tabla;

    }
    else{

        resultado.innerHTML =
        "Ingrese un número entre 1 y 12";

    }

}