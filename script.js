// carrusel 1
let posicion1 = 0
let slides1 = document.querySelectorAll(".comparacion")[0].querySelectorAll(".slide")

// carrusel 2
let posicion2 = 0
let slides2 = document.querySelectorAll(".comparacion")[1].querySelectorAll(".slide")

// carrusel 3
let posicion3 = 0
let slides3 = document.querySelectorAll(".comparacion")[2].querySelectorAll(".slide")



function siguienteSlide(num){

if(num == 0){

slides1[posicion1].classList.remove("activo")
posicion1++

if(posicion1 >= slides1.length){
posicion1 = 0
}

slides1[posicion1].classList.add("activo")

}

if(num == 1){

slides2[posicion2].classList.remove("activo")
posicion2++

if(posicion2 >= slides2.length){
posicion2 = 0
}

slides2[posicion2].classList.add("activo")

}

if(num == 2){

slides3[posicion3].classList.remove("activo")
posicion3++

if(posicion3 >= slides3.length){
posicion3 = 0
}

slides3[posicion3].classList.add("activo")

}

}



function anteriorSlide(num){

if(num == 0){

slides1[posicion1].classList.remove("activo")
posicion1--

if(posicion1 < 0){
posicion1 = slides1.length - 1
}

slides1[posicion1].classList.add("activo")

}

if(num == 1){

slides2[posicion2].classList.remove("activo")
posicion2--

if(posicion2 < 0){
posicion2 = slides2.length - 1
}

slides2[posicion2].classList.add("activo")

}

if(num == 2){

slides3[posicion3].classList.remove("activo")
posicion3--

if(posicion3 < 0){
posicion3 = slides3.length - 1
}

slides3[posicion3].classList.add("activo")

}

}



document.getElementById("formulario").addEventListener("submit", function(e){

e.preventDefault()

Swal.fire(
"Mensaje enviado",
"Gracias por contactar",
"success"
)

})