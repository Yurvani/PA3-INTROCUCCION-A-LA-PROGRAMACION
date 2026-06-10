var producto1 = "Camisa";
var cantidad1 = 15;
var precio1 = 14;

var producto2 = "Pantalón";
var cantidad2 = 8;
var precio2 = 33;

var producto3 = "Zapatos";
var cantidad3 = 5;
var precio3 = 60;

function generarResumen(){

    document.getElementById("tabla").innerHTML =
    "<tr>" +
    "<th>Producto</th>" +
    "<th>Cantidad Vendida</th>" +
    "<th>Precio</th>" +
    "</tr>";

    document.getElementById("tabla").innerHTML +=
    "<tr><td>" + producto1 + "</td><td>" + cantidad1 + "</td><td>" + precio1 + "</td></tr>";

    document.getElementById("tabla").innerHTML +=
    "<tr><td>" + producto2 + "</td><td>" + cantidad2 + "</td><td>" + precio2 + "</td></tr>";

    document.getElementById("tabla").innerHTML +=
    "<tr><td>" + producto3 + "</td><td>" + cantidad3 + "</td><td>" + precio3 + "</td></tr>";

}