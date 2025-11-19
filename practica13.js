const contadorEnlacesTotal = document.getElementById("botonUno");
const divUno = document.getElementById("divUno");

let enlaces = document.getElementsByTagName("a");

contadorEnlacesTotal.addEventListener("click", () => {

    let numEnlaces = enlaces.length;
    
    divUno.innerText = `Tenemos ${numEnlaces} enlaces en el texto.`;
});

const enlaceAliquid = document.getElementById("botonDos");
const divDos = document.getElementById("divDos");

enlaceAliquid.addEventListener("click", () => {

    for (let a of enlaces) {
        if (a.textContent === "Aliquid") {
            divDos.innerText = `El enlace "Aliquid" dirige a: ${a.href}.`;
            break;
        }
    }
});

const contadorTwitter = document.getElementById("botonTres");
const divTres = document.getElementById("divTres");

contadorTwitter.addEventListener("click", () => {

    let enlacesATwitter = 0;

    for (let a of enlaces) {
        if (a.href.includes("twitter.com")) {
            enlacesATwitter++;
        }
    }

    divTres.innerText = `Tenemos ${enlacesATwitter} enlaces que nos dirigen a Twitter.`;
});

const contadorTercerParrafo = document.getElementById("botonCuatro");
const divCuatro = document.getElementById("divCuatro");

const tercerParrafo = document.querySelectorAll("p")[2];

contadorTercerParrafo.addEventListener("click", () => {

    const enlacesEnTercerParrafo = tercerParrafo.getElementsByTagName("a").length;

    divCuatro.innerText = `Tenemos ${enlacesEnTercerParrafo} enlaces en el tercer párrafo.`;
});