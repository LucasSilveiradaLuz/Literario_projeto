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

function verificarRespostas() {
  const totalPerguntas = 5;
  let todasRespondidas = true;

  for (let i = 1; i <= totalPerguntas; i++) {
    const select = document.getElementById(`pergunta${i}`);
    const feedback = document.getElementById(`feedback${i}`);

    select.classList.remove("is-valid", "is-invalid");

    if (select.value === "") {
      feedback.textContent = "Selecione uma opção para continuar.";
      feedback.style.color = "#f3e5ab";
      select.classList.add("is-invalid");
      todasRespondidas = false;
    } else {
      feedback.textContent = "Opção registrada.";
      feedback.style.color = "#d4af37";
      select.classList.add("is-valid");
    }
  }

  const resultadoTotal = document.getElementById("resultadoTotal");

  if (!todasRespondidas) {
    resultadoTotal.innerHTML = `
      <div class="alert alert-warning mt-3" role="alert">
        ⚠️ Por favor, responda todas as perguntas antes de enviar.
      </div>
    `;
    return;
  }

  // Mensagem de envio concluído
  resultadoTotal.innerHTML = `
    <div class="alert alert-success mt-3" role="alert">
      ✅ <strong>Respostas enviadas com sucesso!</strong> Obrigado por participar!
    </div>
  `;
}