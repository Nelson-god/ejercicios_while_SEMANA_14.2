var n = parseInt(prompt("Ingrese un número (negativo para parar): "))
var contador = 0

while (n >= 0) {
    contador+=1
    n = parseInt(prompt("Ingrese otro número (negativo para parar): "))
}

alert("Ingresaste " + contador + " números antes del negativo.")