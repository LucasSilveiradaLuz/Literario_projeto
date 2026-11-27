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
  // Definição das respostas corretas (baseadas no atributo value de cada option)
  // Pergunta 1: value="3" (HTML)
  // Pergunta 2: value="1" (JavaScript)
  // Pergunta 3: value="2" (CSS - a tag <link> é usada principalmente para folhas de estilo CSS)
  // Pergunta 4: value="2" (o HTML - base da página)
  // Pergunta 5: value="1" (CSS)
  
  const gabarito = {
    pergunta1: "3",
    pergunta2: "1",
    pergunta3: "2",
    pergunta4: "2",
    pergunta5: "1"
  };

  let acertos = 0;
  let totalPerguntas = 5;

  for (let i = 1; i <= totalPerguntas; i++) {
    const select = document.getElementById(`pergunta${i}`);
    const feedback = document.getElementById(`feedback${i}`);
    const respostaUsuario = select.value;

    // Remove classes anteriores de estilo
    select.classList.remove("is-valid", "is-invalid");

    if (respostaUsuario === "") {
      feedback.textContent = "Por favor, selecione uma resposta.";
      feedback.style.color = "orange";
      select.classList.add("is-invalid");
    } else if (respostaUsuario === gabarito[`pergunta${i}`]) {
      feedback.textContent = "✔ Resposta certa!";
      feedback.style.color = "green";
      select.classList.add("is-valid");
      acertos++;
    } else {
      feedback.textContent = "✖ Resposta errada.";
      feedback.style.color = "red";
      select.classList.add("is-invalid");
    }
  }

  // Exibe o resultado final
  const resultadoTotal = document.getElementById("resultadoTotal");
  resultadoTotal.textContent = `Você acertou ${acertos} de ${totalPerguntas} perguntas.`;
}