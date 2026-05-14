const contenedorPersonajes = document.querySelector("#contenedorPersonajes");

function mostrarPersonajes(personajes){

    contenedorPersonajes.innerHTML = "";

    personajes.forEach(function(personaje){

        const card = document.createElement("article");

        card.classList.add("card");

        let claseEstado = "";

        if(personaje.status === "Alive"){
            claseEstado = "alive";
        }
        else if(personaje.status === "Dead"){
            claseEstado = "dead";
        }
        else{
            claseEstado = "unknown";
        }

        card.innerHTML = `
        
            <img src="${personaje.image}" alt="${personaje.name}">

            <div class="card-info">

                <h2>${personaje.name}</h2>

                <div class="estado">
                    <div class="circulo ${claseEstado}"></div>
                    <span>${personaje.status}</span>
                </div>

                <p>
                    <strong>Especie:</strong>
                    ${personaje.species}
                </p>

                <p>
                    <strong>Origen:</strong>
                    ${personaje.origin.name}
                </p>

            </div>
        
        `;

        contenedorPersonajes.appendChild(card);

    });

}