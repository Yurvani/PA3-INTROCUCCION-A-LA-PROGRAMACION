var suma = 0;

var contador = 0;

var nota;

var notas = "";

var terminado = false;

function agregarNota(){

    if(terminado == true){

        document.getElementById("resultado").innerHTML =
        "Ya no se pueden ingresar más notas";

    }
    else{

        nota =
        parseInt(document.getElementById("nota").value);

        if(nota == -1){

            terminado = true;

            document.getElementById("resultado").innerHTML =
            "Ahora puede calcular el promedio";

            document.getElementById("nota").value = "";

        }
        else{

            if(nota >= 0 && nota <= 20){

                suma = suma + nota;

                contador++;

                notas = notas + nota + " ";

                document.getElementById("estado").innerHTML =

                "Notas ingresadas: " + notas +

                "<br><br>Suma: " + suma +

                "<br>Cantidad de Notas: " + contador;

                document.getElementById("nota").value = "";

            }
            else{

                document.getElementById("resultado").innerHTML =
                "Ingrese una nota entre 0 y 20";

                document.getElementById("nota").value = "";

            }

        }

    }

}

function calcularPromedio(){

    if(contador > 0){

        document.getElementById("resultado").innerHTML =

        "Promedio Final: " +

        (suma / contador);

    }
    else{

        document.getElementById("resultado").innerHTML =

        "No se ingresaron notas";

    }

}