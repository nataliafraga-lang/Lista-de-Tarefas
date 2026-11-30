let tarefas = [];

function cadastrar() {
    let campoNome = document.getElementById("nome");
    let campoDescricao = document.getElementById("descricao");

    let nome = campoNome.value.trim();
    let descricao = campoDescricao.value.trim();

    if (nome === "" || descricao === "") {
        mostrarMensagem("Digite o nome e a descrição da tarefa!!!");
        return;
    }

    tarefas.push({
        nome: nome,
        descricao: descricao,
        concluida: false
    });

    campoNome.value = "";
    campoDescricao.value = "";
    mostrarMensagem("Tarefa Cadastrada");
    mostrarTarefas();
}

function mostrarTarefas() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";
    tarefas.forEach(function(tarefa) {
    let item = document.createElement("li");
    item.textContent = tarefa.nome + " - " + tarefa.descricao;

    if (tarefa.concluida) {
        item.style.textDecoration = "line-through";
    }
    
    lista.appendChild(item);
});
    document.getElementById("total").textContent = "Total de tarefas: " + tarefas.length;
}

function concluir() {
    let campo = document.getElementById("nome-concluir");
    let nome = campo.value.trim();

    if (nome === "") {
        mostrarMensagem("Digite o nome da tarefa para concluir!!!");
        return;
    }

    let tarefa = tarefas.find(t => t.nome.toLowerCase() === nome.toLowerCase());

    if (!tarefa) {
        mostrarMensagem("Tarefa não encontrada!!!");
        return;
    }

    tarefa.concluida = true;
    campo.value = "";
    mostrarMensagem("Tarefa Concluída");
    mostrarTarefas();
}

function excluir() {
    let campo = document.getElementById("nome-excluir");
    let nome = campo.value.trim();

    if (nome === "") {
        mostrarMensagem("Digite o nome da tarefa para excluir!!!");
        return;
    }

    let indice = tarefas.findIndex(t => t.nome.toLowerCase() === nome.toLowerCase());

    if (indice === -1) {
        mostrarMensagem("Tarefa não encontrada!!!");
        return;
    }

    tarefas.splice(indice, 1);

    campo.value = "";
    mostrarMensagem("Tarefa Excluída");
    mostrarTarefas();
}

function mostrarMensagem(texto) {
    document.getElementById("mensagem").textContent = texto;
}

mostrarTarefas();
