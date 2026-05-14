const URL_API = "https://rickandmortyapi.com/api/character";

async function obtenerPersonajes(pagina){

    try{

        const respuesta = await fetch(`${URL_API}?page=${pagina}`);

        const datos = await respuesta.json();

        return datos;

    }catch(error){

        console.log("Error al obtener personajes");

    }

}

async function buscarPersonajes(nombre){

    try{

        const respuesta = await fetch(`${URL_API}?name=${nombre}`);

        const datos = await respuesta.json();

        return datos;

    }catch(error){

        console.log("Error en la búsqueda");

    }

}