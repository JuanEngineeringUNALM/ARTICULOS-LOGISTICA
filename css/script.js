function agregarArticulo () {

//obtengo el valor del input    
let nuevoArticuloTexto = document.getElementById("nuevo articulo").value.trim();

//validacion de que el input no este vacio
if (nuevoArticuloTexto === "") {
    alert("Debe ingresar un articulo");
    return;
}  

//creo un nuevo elemento de lista
let nuevoArticulo = document.createElement("li");
nuevoArticulo.textContent = nuevoArticuloTexto + " ";

//creo un boton para eliminar el articulo
let botonEliminar = document.createElement("button");
botonEliminar.textContent = "DELETE";
botonEliminar.onclick = function() {nuevoArticulo.remove()};

//agrego el boton de eliminar al elemento de lista
nuevoArticulo.appendChild(botonEliminar);

//agrego el nuevo elemento de lista a la lista existente
document.getElementById("listaArticulos").appendChild(nuevoArticulo);

//limpio el input
document.getElementById("nuevo articulo").value = "";
}