//cuadros por lado al iniciar
const DEFAULT_SIZE = 16

//tamaño fijo del ancho del contenedor
const GRID_WIDTH = 960

//máxima cantidad de cuadros por lado
const MAX_SIZE = 100

//mínima cantidad de cuadros por lado
const MIN_SIZE = 1

//color que pinta el mouse
const PAINT_COLOR = 'red'

//constantes del DOM
const container = document.querySelector('#container')
const newGridButton = document.querySelector('#newGridButton')

//ancho fijo para que las filas tengan el tamaño calculado
container.style.width = `${GRID_WIDTH}px`

//crear el grid
function createGrid(size) {
    const totalSquares = size * size
    const squareSize = GRID_WIDTH / size
    for (let i = 0; i < totalSquares; i++) {
        const square = document.createElement('div')
        square.classList.add('square')
        square.style.width = `${squareSize}px`
        square.style.height = `${squareSize}px`
        container.appendChild(square)
    }
}

//listener en el contenedor para abarcar todos los cuadros sin importar la cantidad que contenga
container.addEventListener('mouseover', (e) => {
    if (e.target.classList.contains('square')) {
        e.target.style.backgroundColor = PAINT_COLOR
    }
})

createGrid(DEFAULT_SIZE)

newGridButton.addEventListener('click', () => {
    const answer = prompt(`¿Cuántos cuadros por lado? (${MIN_SIZE} a ${MAX_SIZE})`)
    const amount = Number(answer)
    //evita vaciar el contenedor con valores no esperados
    if (
        answer === null
        || amount < MIN_SIZE
        || amount > MAX_SIZE
        || !Number.isInteger(amount)
    ) {
        return
    }
    container.textContent = ''
    createGrid(amount)
})