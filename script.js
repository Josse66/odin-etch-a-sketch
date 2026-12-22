//cuadros por lado al iniciar
const DEFAULT_SIZE = 16

//tamaño fijo del ancho del contenedor 
const GRID_WIDTH = 960

//constantes del DOM
const container = document.querySelector('#container')
container.style.width = `${GRID_WIDTH}px`

//crear el grid
function createGrid(size) {
    const totalSquares = size * size
    const squareSize = GRID_WIDTH/size
    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div')
        square.classList.add('square')
        square.style.width = `${squareSize}px`
        square.style.height = `${squareSize}px`
        container.appendChild(square)
    }
}

createGrid(DEFAULT_SIZE)