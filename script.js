//cuadros por lado al iniciar
const DEFAULT_SIZE = 16

//constantes del DOM
const container = document.querySelector('#container')

//crear el grid
function createGrid(size) {
    const totalSquares = size * size
    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div')
        square.classList.add('square')
        container.appendChild(square)
    }
}

createGrid(DEFAULT_SIZE)