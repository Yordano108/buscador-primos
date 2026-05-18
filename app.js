const RESULTADO = document.getElementById("resultado");
const BOX = document.getElementById("box");

function esPrimo(numero) {
    if (isNaN(numero) || numero < 2) return false;
    let incrementar = 2;
    let esPrimo = true;
    while (incrementar < numero && esPrimo) {
        if (numero % incrementar === 0) esPrimo = false;
        incrementar++;
    }
    return esPrimo;
}

function buscarPrimerPrimo() {
    const miArray = [];
    for (let k = 0; k < 8; k++) {
        miArray.push(Math.floor(Math.random() * 29) + 2);
    }
    // ---------------------------

    let i = 0;
    let primoEncontrado = null;
    let posicion = -1;

    do {
        if (esPrimo(miArray[i])) {
            primoEncontrado = miArray[i];
            posicion = i;
        }
        i++;
    } while (primoEncontrado === null && i < miArray.length);

    if (primoEncontrado !== null) {
        RESULTADO.innerHTML = `
            <span class="text-[#a9927d] font-bold text-xl block mb-2">¡Primo Encontrado!</span>
            <span class="text-white text-md block mb-3">Analizando el array: <code class="bg-black/40 px-2 py-1 rounded text-amber-400">[${miArray.join(", ")}]</code></span>
            <span class="text-white text-md">El primer número primo es el <strong class="text-[#a9927d] text-2xl font-black">${primoEncontrado}</strong> encontrado en la posición ${posicion + 1}</span>
        `;
        BOX.style.borderColor = "#a9927d";
        BOX.style.boxShadow = "0 0 20px rgba(169, 146, 125, 0.15)";
    } else {
        RESULTADO.innerHTML = `
            <span class="text-[#a9927d] font-bold text-xl block mb-2">Resultado:</span>
            <span class="text-white text-md block mb-3">Analizando el array: <code class="bg-black/40 px-2 py-1 rounded text-red-400">[${miArray.join(", ")}]</code></span>
            <span class="text-red-400 text-md font-medium">No se encontró ningún número primo en el array</span>
        `;
        BOX.style.borderColor = "rgba(255, 255, 255, 0.05)";
        BOX.style.boxShadow = "none";
    }
}
