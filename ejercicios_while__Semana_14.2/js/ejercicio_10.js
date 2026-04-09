var producto = 1
var n

while (producto <= 500) {
    n = parseInt(prompt("Producto actual: " + producto + ". Ingrese un número: "))
    producto *= n
}

alert("El producto final superó los 500: " + producto);