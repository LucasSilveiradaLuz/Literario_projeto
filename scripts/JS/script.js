let tamanhoFonte = 16;

function aumentarFonte(){
    tamanhoFonte += 2;
    document.documentElement.style.setProperty('--font-size', tamanhoFonte + 'px');

}

function diminuirFonte(){
    tamanhoFonte -= 2;
    document.documentElement.style.setProperty('--font-size', tamanhoFonte + 'px');

}

function toggleContraste(){
    document.body.classList.toggle('high-contrast');

}

function lerPagina(){
    const texto = document.body.innerText;
    const fala = new SpeechSynthesisUtterance(texto);
    fala.lang = "pt-BR";
    speechSynthesis.speak(fala);
}

// function lerPagina() {
//         const texto = document.body.innerText;
//     const fala = new SpeechSynthesisUtterance(texto);
//     fala.lang = "pt-BR";
//     speechSynthesis.speak(fala);


//  if (speechSynthesis.speaking && !pausado) {
//         speechSynthesis.pause();
//         pausado = true;
//         return;
//     }

//     if (pausado) {
//         speechSynthesis.resume();
//         pausado = false;
//         return;
//     }



