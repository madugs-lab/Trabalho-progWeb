const form = document.getElementById("form");
const input = document.getElementById("novaTarefa");
const lista = document.getElementById("lista");
const contador = document.getElementById("contador");

let tarefas = [];

try {
  tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
} catch (erro) {
  tarefas = [];
}

function salvar() {
  try {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  } catch (erro) {
    // se o navegador bloquear o salvamento, a lista continua funcionando
  }
}

function mostrar() {
  lista.innerHTML = "";

  if (tarefas.length === 0) {
    const vazio = document.createElement("li");
    vazio.className = "vazio";
    vazio.textContent = "Nenhuma tarefa por aqui. Adicione a primeira!";
    lista.appendChild(vazio);
  }

  tarefas.forEach(function (tarefa, i) {
    const li = document.createElement("li");
    if (tarefa.feita) li.className = "feita";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.feita;
    checkbox.addEventListener("change", function () {
      tarefa.feita = checkbox.checked;
      salvar();
      mostrar();
    });

    const texto = document.createElement("span");
    texto.textContent = tarefa.texto;

    const botao = document.createElement("button");
    botao.className = "excluir";
    botao.textContent = "Excluir";
    botao.addEventListener("click", function () {
      tarefas.splice(i, 1);
      salvar();
      mostrar();
    });

    li.append(checkbox, texto, botao);
    lista.appendChild(li);
  });

  const pendentes = tarefas.filter(function (t) { return !t.feita; }).length;
  contador.textContent = pendentes === 1
    ? "1 tarefa pendente"
    : pendentes + " tarefas pendentes";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const texto = input.value.trim();
  if (texto === "") return;

  tarefas.push({ texto: texto, feita: false });
  input.value = "";
  salvar();
  mostrar();
});

mostrar();