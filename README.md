# Lista de Tarefas — Prática de JavaScript (DOM)

Projeto de estudo em **JavaScript puro (Vanilla JS)**, focado em manipulação de estado dinâmico (array que cresce/encolhe) e re-renderização do DOM — um padrão conceitual próximo do que frameworks como React fazem por debaixo dos panos.

## 📋 Sobre o projeto

Lista de tarefas (to-do list) onde o usuário pode adicionar, concluir e remover itens. Diferente do catálogo de produtos (que vinha de dados fixos), aqui os dados são **criados pelo próprio usuário** em tempo real.

## ⚙️ Funcionalidades

- **Adicionar tarefa** — campo de texto + botão, com validação de campo vazio.
- **Renderização dinâmica** — toda vez que o estado muda, a lista é limpa e recriada do array `tarefas`.
- **Marcar como concluída** *(em desenvolvimento)* — alterna o status da tarefa e aplica estilo riscado.
- **Remover tarefa** *(em desenvolvimento)* — remove o item do array e da tela.
- **Contador de pendentes** *(em desenvolvimento)* — mostra quantas tarefas ainda não foram concluídas.

## 🛠️ Tecnologias utilizadas

- **HTML5**
- **CSS3** (Flexbox)
- **JavaScript (Vanilla)** — sem bibliotecas

## 📁 Estrutura de arquivos

```
atividade-js-tarefas/
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## 🚀 Como executar

```bash
git clone https://github.com/eliasalmeidaa/tarefa-filtro-status-javascript.git
cd tarefa-filtro-status-javascript
```

Depois, abra o `index.html` no navegador.

## 💡 O que estou praticando com este projeto

- Array global que persiste entre eventos (estado da aplicação)
- Criação de objetos com `id` único (`Date.now()`)
- `Array.push()` para adicionar itens
- Função reutilizável de renderização, chamada a partir de múltiplos eventos
- Criação dinâmica de elementos (`createElement`, `appendChild`) — mesmo padrão do exercício de catálogo
- Próximos passos: `Array.filter()` (remover), alternância de propriedade booleana (concluir), e contagem condicional (contador de pendentes)

## 🚧 Status

Projeto em andamento — Parte 1 (adicionar) e parte da renderização (criação dos elementos) concluídas. Faltam: montagem dos elementos na árvore DOM, eventos de concluir/remover, e contador.

---

Desenvolvido por [Elias Martins de Almeida](https://github.com/eliasalmeidaa) como prática de JavaScript aplicado a manipulação de estado e DOM.