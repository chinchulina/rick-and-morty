const btnAnterior = document.querySelector("#btnAnterior");

const btnSiguiente = document.querySelector("#btnSiguiente");

const numeroPagina = document.querySelector("#numeroPagina");

const inputBusqueda = document.querySelector("#inputBusqueda");

const btnBuscar = document.querySelector("#btnBuscar");

let paginaActual = 1;

async function cargarPagina(pagina){

    const datos = await obtenerPersonajes(pagina);

    mostrarPersonajes(datos.results);

    numeroPagina.innerText = `Página ${pagina} de ${datos.info.pages}`;

    if(datos.info.prev === null){
        btnAnterior.disabled = true;
    }
    else{
        btnAnterior.disabled = false;
    }

    if(datos.info.next === null){
        btnSiguiente.disabled = true;
    }
    else{
        btnSiguiente.disabled = false;
    }

}

btnSiguiente.addEventListener("click", function(){

    paginaActual++;

    cargarPagina(paginaActual);

});

btnAnterior.addEventListener("click", function(){

    paginaActual--;

    cargarPagina(paginaActual);

});

cargarPagina(paginaActual);

btnBuscar.addEventListener("click", async function(){

    const texto = inputBusqueda.value;

    if(texto === ""){
        cargarPagina(1);
        return;
    }

    const datos = await buscarPersonajes(texto);

    if(datos.results){
        mostrarPersonajes(datos.results);

        numeroPagina.innerText = "Resultado de búsqueda";

        btnAnterior.disabled = true;

        btnSiguiente.disabled = true;
    }
    else{
        contenedorPersonajes.innerHTML = `
            <p>No se encontraron personajes</p>
        `;
    }

});