document.addEventListener("DOMContentLoaded", () => {
  const codeBlock = document.querySelector(".sobre-nos .descricao code");
  const originalText = codeBlock.textContent;
  codeBlock.textContent = ""; // Limpa o conteúdo original

  let index = 0;

  function typeWriter() {
    if (index < originalText.length) {
      codeBlock.textContent += originalText.charAt(index);
      index++;
      setTimeout(typeWriter, 20); // Velocidade da digitação (em ms)
    }
  }

  typeWriter();
});