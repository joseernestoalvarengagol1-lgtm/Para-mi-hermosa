const inicio = document.getElementById("inicio");
const pagina1 = document.getElementById("pagina1");
const pagina2 = document.getElementById("pagina2");
const pagina3 = document.getElementById("pagina3");
const final = document.getElementById("final");

document.getElementById("btnInicio").addEventListener("click", () => {
    inicio.classList.add("oculto");
    pagina1.classList.remove("oculto");
});

document.getElementById("btn1").addEventListener("click", () => {
    pagina1.classList.add("oculto");
    pagina2.classList.remove("oculto");
});

document.getElementById("btn2").addEventListener("click", () => {
    pagina2.classList.add("oculto");
    pagina3.classList.remove("oculto");
});

document.getElementById("btn3").addEventListener("click", () => {
    pagina3.classList.add("oculto");
    final.classList.remove("oculto");
});