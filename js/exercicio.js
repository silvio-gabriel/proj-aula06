function criarQuadrados() {
    const valor = document.getElementById("numero").value;
    const area = document.getElementById("area-quadrado");

    for (let i = 1; i <= valor; i++) {
        const quadrado = document.createElement("div");
        quadrado.classList.add("quadrado");

        let x = Math.random()*window.innerWidth - 35;
        let y = Math.random()*window.innerHeight - 35;

        quadrado.style.position = "absolute";
        quadrado.style.left = x + "px";
        quadrado.style.top = y + "px";

        area.appendChild(quadrado);
    }
}