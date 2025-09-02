
/*Ejercicio Número 1

1- Crear un array llamado meses y que almacene el nombre de los doce meses del año. Mostrar por pantalla en forma de lista los doce nombres del arreglo.*/

//Solución


/*
let meses =["Enero", "Febrero", "Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"]

document.write("<h2>Lista de meses</h2>");
document.write("<ul>");

meses.forEach(mes => {
  document.write(`<li>${mes}</li>`);
});

document.write("</ul>");
*/


/*Ejercicio Número 2

2-  Crear un script que solicite al usuario mediante un prompt el nombre de ciudades y almacenarlas en un arreglo, cuando el usuario selecciona cancelar se debe mostrar el arreglo generado, luego realizar las siguientes acciones:


•	Mostrar la longitud del arreglo.
•	Mostrar en el documento web los ítems de las posiciones primera, tercera y última.
•	Añade en última posición la ciudad de París.
•	Escribe por pantalla el elemento que ocupa la segunda posición.
•	Sustituye el elemento que ocupa la segunda posición por la ciudad de 'Barcelona'.
*/

//Solución

/*

let ciudades = [];
let ciudad = prompt("Ingrese el nombre de una ciudad (Cancelar para finalizar");

while(ciudad!==null){
    ciudades.push(ciudad)
    ciudad = prompt("Ingrese el nombre de otra ciudad (Cancelar para finalizar");
}

//Mostrar el arreglo
document.writeln(ciudades);
//Mostrar la longitud del arreglo
document.writeln(`<p>La cantidad de ciudades ingresadas es: ${ciudades.length} </p>`);
//Mostrar en el documento web los ítems de las posiciones primera, tercera y última.
document.writeln(`<p>El elemento en la primera posición es: ${ciudades[0]} </p>`);
document.writeln(`<p>El elemento en la tercera posición es: ${ciudades[2]} </p>`);
document.writeln(`<p>El elemento en la última posición es: ${ciudades[ciudades.length-1]} </p>`);

ciudades.map((ciudad)=> document.writeln(`<p>Ciudad: ${ciudad}</p>`))
//Añade en última posición la ciudad de París.
ciudades.push("París");
ciudades.map((ciudad)=> document.writeln(`<p>Ciudad: ${ciudad}</p>`))
//Escribe por pantalla el elemento que ocupa la segunda posición.
document.writeln(`<p>El elemento en la segunda posición es: ${ciudades[1]} </p>`);
//Sustituye el elemento que ocupa la segunda posición por la ciudad de 'Barcelona'.
ciudades.splice(1,1,"Barcelona");
ciudades.map((ciudad)=> document.writeln(`<p>Ciudad: ${ciudad}</p>`))

*/







/*Ejercicio Número 3

3- Escribir un script que simule el lanzamiento de dos dados. Hacer uso de la función Math.random para obtener números aleatorios entre 1 y 6 para cada uno de los lanzamientos de los dados. Sumar el resultado de lanzar dos dados y anotar en un array el número de apariciones de dicha suma, repitiendo 50 veces esta operación.*/

//Solucion
/*
let sumas =[];
let repetición = 1;
for(let i=1; i<=50;i++){
    let dado1 = Math.ceil(Math.random()*6);
    let dado2 = Math.ceil(Math.random()*6); // Math.ceil me devuelve el entero superior mas cercano a mi argumeto numérico y  match.random devuelve un número entre cero y uno incluye 0 no 1
    let resultado = dado1 + dado2;
    sumas.push(resultado);  
}
console.log(sumas)

sumas.sort((a,b) =>a-b)
console.log(sumas)

for(let j =0; j< sumas.length; j++ ){
    if(sumas[j] === sumas[j+1]){
        repetición++
    }else{
        document.write(`<p> La suma ${sumas[j]} tiene ${repetición} repeticiones </p>`)}
        repetición = 1
}
*/



/*Ejercicio Número 4

4- Escribir el código de una función a la que se pasa como parámetro un número entero y devuelve como resultado una cadena de texto que indica si el número es par o impar. Mostrar por pantalla el resultado devuelto por la función.*/

//Solución

/*

function parImpar(numero) {
  if (numero % 2 === 0) {
    return `El número ${numero} es par.`;
  } else {
    return `El número ${numero} es impar.`;
  }
}

let entrada = +prompt("Ingrese un número entero");

let resultado = parImpar(entrada);
document.writeln(`<p>${resultado}</p>`);
*/


/*Ejercicio Número 5

- Definir una función que muestre información sobre una cadena de texto que se le pasa como argumento. A partir de la cadena que se le pasa, la función determina si esa cadena está formada sólo por mayúsculas, sólo por minúsculas o por una mezcla de ambas.
*/

//Solucion

/*
function Cadena(texto) {
  if (texto === texto.toUpperCase()) {
    return "La cadena está formada solo por MAYÚSCULAS.";
  } else if (texto === texto.toLowerCase()) {
    return "La cadena está formada solo por minúsculas.";
  } else {
    return "La cadena contiene una mezcla de mayúsculas y minúsculas.";
  }
}

// Ejemplo de uso
let entrada = prompt("Ingrese una cadena de texto:");
let resultado = Cadena(entrada);
document.writeln(`<p>${resultado}</p>`);
*/


/*Ejercicio Número 6

Solicitar por pantalla al usuario ingresar el valor de los lados de un rectángulo, luego crear una función para calcular su perímetro y mostrarlo por pantalla.
•	La fórmula del perímetro  es p = 2*(a +b)*/

//Solución

/*
let ladoA = +prompt("Ingrese el valor del lado A del rectángulo:");
let ladoB = +prompt("Ingrese el valor del lado B del rectángulo:");


function calcularPerimetro(a, b) {
  if (a === b) {
    return "Los lados son iguales. Esto no es un rectángulo, es un cuadrado.";
  } else {
    return `El perímetro del rectángulo es: ${2 * (a + b)}`;
  }
}


let resultado = calcularPerimetro(ladoA, ladoB);
document.write(`<p>${resultado}</p>`);
*/




/*Ejercicio Número 7

Escriba un script que muestre la tabla de multiplicar de un número ingresado por pantalla, la creación de la tabla debe ser realizada con una función y mostrar solo los resultados del 1 al 10 del número elegido por el usuario.*/

//Solución

/*
let numero = +prompt("Ingrese el número del cual desea la tabla de multiplicar");
const tabla = (numero) => {

    document.writeln(`<h2>Tabla de multiplicar del ${numero}</h2>`);
    document.writeln("<table border='3' cellpadding='10' >");
    document.writeln("<tr><th>Multiplicación</th><th> Resultado </th></tr>");
    
    for (let i = 1; i <= 10; i ++){
        document.writeln(`<tr><td> ${numero} x ${i}</td>: <td>${numero*i}</td></tr>`)
    }
    document.writeln("</table>")
};
tabla(numero);
*/




