const prompt = require("prompt-sync")()
let numero1 = Number(prompt("Ingresar el primer numero: "))
let numero2 = Number(prompt("Ingresar el segundo numero: "))
let numero3 = Number(prompt("Ingresar el tercer numero: "))
let mayor
let menor
let centro

if (numero1===numero2&&numero2===numero3) {

    console.log("Los tres números son iguales")

} else {

    if (numero1>=numero2&&numero1>=numero3) {
        mayor = numero1

        if (numero2>=numero3) {
            centro = numero2
            menor = numero3
        } else {
            centro = numero3
            menor = numero2
        }

    } else if (numero2>=numero1&&numero2>=numero3) {
        mayor = numero2

        if (numero1>=numero3) {
            centro = numero1
            menor = numero3
        } else {
            centro = numero3
            menor = numero1
        }

    } else {
        mayor = numero3

        if (numero1>=numero2) {
            centro = numero1
            menor = numero2
        } else {
            centro = numero2
            menor = numero1
        }
    }

    console.log("Orden de mayor a menor:")
    console.log(mayor, centro, menor)

    console.log("Orden de menor a mayor:")
    console.log(menor, centro, mayor)
}