# Lista de Tarefas — Prática de JavaScript (DOM)

Projeto de estudo em **JavaScript puro (Vanilla JS)**, focado em manipulação de estado dinâmico (array que cresce/encolhe) e re-renderização do DOM — um padrão conceitual próximo do que frameworks como React fazem por debaixo dos panos.

## 📋 Sobre o projeto

Lista de tarefas (to-do list) onde o usuário pode adicionar, concluir e remover itens. Diferente do catálogo de produtos (que vinha de dados fixos), aqui os dados são **criados pelo próprio usuário** em tempo real.

## ⚙️ Funcionalidades

- **Adicionar tarefa** — campo de texto + botão, com validação de campo vazio.
- **Renderização dinâmica** — toda vez que o estado muda, a lista é limpa e recriada a partir do array `tarefas`.
- **Marcar como concluída** — alterna o status da tarefa (`concluida: true/false`) e aplica estilo riscado/acinzentado via classe CSS.
- **Remover tarefa** — remove o item do array (usando `Array.filter`, comparando por `id` único) e da tela.
- **Contador de pendentes** — mostra em tempo real quantas tarefas ainda não foram concluídas.

## 🛠️ Tecnologias utilizadas

- **HTML5**
- **CSS3** (Flexbox)
- **JavaScript (Vanilla)** — sem bibliotecas

## 📁 Estrutura de arquivos

```
tarefa-filtro-status-javascript/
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

## 💡 O que pratiquei com este projeto

- Array global (`let`) que persiste e é atualizado entre eventos (estado da aplicação)
- Criação de objetos com `id` único (`Date.now()`)
- `Array.push()` para adicionar itens
- `Array.filter()` para remover itens e para calcular contagens condicionais
- Inversão de valor booleano (`!valor`) para alternar status
- Função reutilizável de renderização, chamada a partir de múltiplos eventos (adicionar, concluir, remover)
- Criação dinâmica de elementos (`createElement`, `appendChild`) — mesmo padrão do exercício de catálogo
- Closures: acesso a variáveis do escopo externo (`tarefa`) dentro de callbacks de evento criados num loop
- Diferença entre `const` e `let` na prática (quando uma variável precisa ser reatribuída)

## 🔭 Próximos passos possíveis

- Persistir as tarefas com `localStorage`, para não perder a lista ao recarregar a página
- Filtro visual (mostrar só pendentes / só concluídas)
- Edição do texto de uma tarefa já existente

---

Desenvolvido por [Elias Martins de Almeida](https://github.com/eliasalmeidaa) como prática de JavaScript aplicado a manipulação de estado e DOM.