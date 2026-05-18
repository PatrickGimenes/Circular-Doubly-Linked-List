# Circular Doubly Linked List Simulator

Simulador visual de uma Circular Doubly Linked List utilizando HTML, CSS e JavaScript.

## Funcionalidades

- Inserção de nós
- Remoção por índice
- Seleção de nós
- Visualização circular
- Navegação entre nós
- Exibição do próximo e anterior
- Limpar lista
- Gerar exemplo automaticamente

---

# Estrutura do Projeto

```txt
project/
│
├── index.html
├── style.css
└── script.js
```

---

# Conceitos Utilizados

## Circular Doubly Linked List

Uma lista circular duplamente encadeada possui:

- Ponteiro para o próximo nó
- Ponteiro para o nó anterior
- O último nó aponta para o primeiro
- O primeiro nó aponta para o último

Exemplo:

```txt
10 ⇄ 20 ⇄ 30 ⇄ 40
↑               ↓
└───────────────┘
```

---

# Classe Node

```javascript
class Node{
    constructor(value){
        this.value = value
        this.next = null
        this.prev = null
    }
}
```

Cada nó possui:

| Propriedade | Descrição |
|---|---|
| value | Valor armazenado |
| next | Próximo nó |
| prev | Nó anterior |

---

# Classe CircularDoublyLinkedList

```javascript
class CircularDoublyLinkedList{
    constructor(){
        this.head = null
        this.size = 0
        this.selected = null
    }
}
```

## Propriedades

| Propriedade | Descrição |
|---|---|
| head | Primeiro nó |
| size | Quantidade de nós |
| selected | Nó selecionado |

---

# Inserção

```javascript
append(value)
```

Insere um novo nó no final da lista.

### Funcionamento

1. Cria um novo nó
2. Verifica se a lista está vazia
3. Atualiza ponteiros `next` e `prev`
4. Mantém a circularidade

---

# Remoção por Índice

```javascript
remove(index)
```

Remove um nó pelo índice.

### Funcionamento

1. Percorre a lista
2. Encontra o índice
3. Ajusta os ponteiros
4. Atualiza head se necessário

---

# Seleção de Nó

```javascript
selectByIndex()
```

Seleciona um nó pelo índice.

Quando um nó é selecionado:

- O nó fica destacado
- O anterior é exibido
- O próximo é exibido

---

# Renderização Circular

Os nós são posicionados utilizando trigonometria.

```javascript
const x = centerX + Math.cos(angle) * radius
const y = centerY + Math.sin(angle) * radius
```

## Resultado

Os elementos são distribuídos em círculo.

---

# Desenho das Setas

As setas utilizam SVG com curvas.

```javascript
drawArrow(x1,y1,x2,y2)
```

Isso melhora:

- alinhamento
- legibilidade
- visualização da direção

---

# Interface

## Sidebar

Contém:

- Inserção
- Remoção
- Seleção
- Limpar lista
- Gerar exemplo

---

# Nó Selecionado

Exibe:

| Campo | Valor |
|---|---|
| Anterior | Nó anterior |
| Atual | Nó atual |
| Próximo | Próximo nó |

---

# Função Limpar Tudo

```javascript
function clearList(){

    list.head = null
    list.size = 0
    list.selected = null

    render()
}
```

---

# Tecnologias

- HTML5
- CSS3
- JavaScript
- SVG

---

# Melhorias Futuras

- Animações de inserção
- Drag and drop
- Inserção por índice
- Remoção animada
- Busca visual
- Tema claro/escuro
- Responsividade mobile

---

# Como Executar

1. Crie os arquivos:
   - index.html
   - style.css
   - script.js

2. Cole os códigos

3. Abra o `index.html` no navegador

---

# Objetivo Educacional

Este projeto ajuda no estudo de:

- Estruturas de dados
- Ponteiros
- Manipulação DOM
- SVG
- Algoritmos
- Visualização computacional
```