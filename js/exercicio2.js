const nomes = ["Luisa", "Silvio", "Murilo"];
const btn = document.getElementById("btn");

nomes.forEach((nomes) => {
    console.log("Olá " + nomes + ", seja bem-vindo(a)!");
})

btn.addEventListener("click", () => {
    nomes.forEach((nomes) => {
        alert("Oi, " + nomes + ". Seja bem-vindo(a)!");
    })
})