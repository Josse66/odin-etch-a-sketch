//cuadros por lado al iniciar
const DEFAULT_SIZE = 16

//tamaño fijo del ancho del contenedor
const GRID_WIDTH = 960

//máxima cantidad de cuadros por lado
const MAX_SIZE = 100

//mínima cantidad de cuadros por lado
const MIN_SIZE = 1

//máximo valor de cada canal rgb
const MAX_COLOR_VALUE = 255

//mínimo valor de cada canal rgb
const MIN_COLOR_VALUE = 0

//cantidad de opacidad que aumenta con cada pasada sobre un cuadro
const OPACITY_STEP = 0.1

//máxima opacidad
const MAX_OPACITY = 1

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

//función que nos da un número random en un rango (investigada)
function getRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

//crear colores al azar con números random rgb
function getRandomColor() {
    const red = getRandomNumber(MIN_COLOR_VALUE, MAX_COLOR_VALUE)
    const green = getRandomNumber(MIN_COLOR_VALUE, MAX_COLOR_VALUE)
    const blue = getRandomNumber(MIN_COLOR_VALUE, MAX_COLOR_VALUE)
    return `rgb(${red}, ${green}, ${blue})`
}

//almacena el historial de hover de forma aislada en cada elemento usando dataset
//evitando compartir un contador global
function darkenSquare(square) {
    const hoverCount = Number(square.dataset.hoverCount) || 0
    const newHoverCount = hoverCount + 1
    square.dataset.hoverCount = newHoverCount
    square.style.opacity = Math.min(MAX_OPACITY, newHoverCount * OPACITY_STEP)
}

//listener en el contenedor para abarcar todos los cuadros sin importar la cantidad que contenga
container.addEventListener('mouseover', (e) => {
    if (e.target.classList.contains('square')) {
        e.target.style.backgroundColor = getRandomColor()
        darkenSquare(e.target)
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