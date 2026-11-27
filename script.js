const botoesServico = document.querySelectorAll(".selecionar-servico");
const selectServico = document.getElementById("servico");
const formAgendamento = document.getElementById("form-agendamento");
const confirmacaoAgendamento = document.getElementById("confirmacao-agendamento");

botoesServico.forEach((botao) => {
  botao.addEventListener("click", () => {
    const servicoEscolhido = botao.getAttribute("data-servico");
    selectServico.value = servicoEscolhido;
    document.getElementById("agendar").scrollIntoView({ behavior: "smooth" });
  });
});

formAgendamento.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const whatsapp = document.getElementById("whatsapp").value.trim();
  const data = document.getElementById("data").value;
  const servico = selectServico.value;
  const protocolo = "FP-" + Math.floor(100000 + Math.random() * 900000);

  confirmacaoAgendamento.classList.remove("hidden");
  confirmacaoAgendamento.innerHTML = `
    <p class="font-bold text-base mb-1">Pré-agendamento registrado (${protocolo})!</p>
    <p><strong>Cliente:</strong> ${nome}</p>
    <p><strong>WhatsApp:</strong> ${whatsapp}</p>
    <p><strong>Serviço:</strong> ${servico}</p>
    <p><strong>Data preferencial:</strong> ${data || "A combinar"}</p>
  `;
});
