var suma = 0
var n = parseInt(prompt("Ingrese un número (0 para terminar): "))
while (n !== 0) {
    suma += n    
    n = parseInt(prompt("Ingrese otro número (0 para terminar): "))
}

alert("La suma total es: " + suma)