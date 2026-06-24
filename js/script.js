const botaoAdd = document.getElementById('botao-adicionar');
const inputTarefa = document.getElementById('campo-nova-tarefa');
const listTarefa = document.getElementById('lista-tarefas');

const tarefas =  [];

function renderizar(){
    listTarefa.innerHTML = '';

    tarefas.forEach(function(tarefa){

        const container = document.createElement('div');
        container.classList.add('item-tarefa');

        const textoTarefa = document.createElement('p');
        textoTarefa.textContent = tarefa.texto;
        textoTarefa.classList.add('texto-tarefa');

        const botaoConcluir = document.createElement('button');
        botaoConcluir.classList.add('botao-concluir');
        botaoConcluir.textContent = 'Concluir';

        const botaoRemover = document.createElement('button');
        botaoRemover.classList.add('botao-remover');
        botaoRemover.textContent = 'Remover';
    })
}

botaoAdd.addEventListener('click', function(){

    const verifiTarefa = inputTarefa.value;

    if(verifiTarefa === ''){
        alert('Erro, digite algo válido!');
    }else{
        const novaTarefa = {id: Date.now(), texto: verifiTarefa, concluida: false};
        tarefas.push(novaTarefa);
        inputTarefa.value = ''
        renderizar();
    }
})
