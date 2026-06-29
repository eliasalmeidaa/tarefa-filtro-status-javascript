const botaoAdd = document.getElementById('botao-adicionar');
const inputTarefa = document.getElementById('campo-nova-tarefa');
const listTarefa = document.getElementById('lista-tarefas');
const pendencia = document.getElementById('contador-pendentes');
//Como vai utilizar remover e concluir necessita colocar o let como forma de mudança de valor, o const não pode.
let tarefas =  [];

function renderizar(){
    listTarefa.innerHTML = '';

    const pendentes = tarefas.filter(function(i){
        return i.concluida === false;
    })
    console.log(pendentes.length);
    pendencia.textContent = `${pendentes.length} pendentes`;

    tarefas.forEach(function(tarefa){

        const container = document.createElement('div');
        container.classList.add('item-tarefa');

        if(tarefa.concluida){
           container.classList.add('concluida');
        };

        const textoTarefa = document.createElement('p');
        textoTarefa.textContent = tarefa.texto;
        textoTarefa.classList.add('texto-tarefa');
        container.appendChild(textoTarefa);

        const botaoConcluir = document.createElement('button');
        botaoConcluir.classList.add('botao-concluir');
        botaoConcluir.textContent = 'Concluir';
        botaoConcluir.addEventListener('click', function(){
            tarefa.concluida = !tarefa.concluida;
            renderizar();
        });

        container.appendChild(botaoConcluir);

        const botaoRemover = document.createElement('button');
        botaoRemover.classList.add('botao-remover');
        botaoRemover.textContent = 'Remover';
        botaoRemover.addEventListener('click', function(){
            tarefas = tarefas.filter(function(task){
                //Tem como função analisar pelo filter a array colocada no tarefa
                //Será comparados o ID, onde se for diferente, será permanecido a tarefa
                //Se for igual será excluido
                return task.id !== tarefa.id;
            });
            renderizar();
        });

        container.appendChild(botaoRemover);    

        listTarefa.appendChild(container);
    });
};


botaoAdd.addEventListener('click', function(){

    const verifiTarefa = inputTarefa.value;

    if(verifiTarefa === ''){
        alert('Erro, digite algo válido!');
    }else{
        const novaTarefa = {id: Date.now(), texto: verifiTarefa, concluida: false};
        tarefas.push(novaTarefa);
        inputTarefa.value = '';
        renderizar();
    }
})
