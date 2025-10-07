// const now = new Date()

// const start = new Date (0)

// console.log(now.getFullYear())

// now.setFullYear(2026)

// console.log(now)
// console.log(now.toLocaleDateString())


// =====

let mode = 'full'

const output = document.getElementById('output')
const fullBtn = document.getElementById('full')
const dateBtn = document.getElementById('date')
const timeBtn = document.getElementById('time')

function bindMode(name) {
    return function () {
        mode = name
        update()
    }
}

fullBtn.onclick = bindMode('full')
dateBtn.onclick = bindMode('date')
timeBtn.onclick = bindMode('time')

setInterval(update, 1000)
update()


function update() {
    output.textContent = format (mode)
}

function format(formatMode) {
    const now = new Date()

    switch (formatMode) {
        case 'time' :
            return now.toLocaleTimeString()
        case 'date' :
            return now.toLocaleDateString()
        case 'full' :
            return now.toLocaleDateString() + ' ' + now.toLocaleTimeString()
        default:
            return now.toLocaleTimeString()
    }
}