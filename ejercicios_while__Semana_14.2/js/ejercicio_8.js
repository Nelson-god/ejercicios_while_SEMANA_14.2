var suma = 0
var contador = 0
var n = parseInt(prompt("Ingrese un número (-1 para terminar): "))

while (n !== -1) {
    suma += n
    contador+=1
    n = parseInt(prompt("Ingrese otro número (-1 para terminar): "));
}
alert("El promedio es: " + promedio);