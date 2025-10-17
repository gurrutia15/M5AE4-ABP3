const input = document.getElementById('nombreInput')
const boton = document.getElementById('saludarBtn')

// const nombre= prompt('Ingresa tu nombre: ')
function saludo(texto) {
    const salida = document.getElementById('salida');
    const parrafo = document.createElement('p')
    parrafo.textContent = texto
    salida.appendChild(parrafo);
}

// === Actividad 1: Saludo y café (usando DOM) ===
function funcionPrincipal(nombre, callback) {
    saludo(`Buenos días ${nombre}`);
    callback();
}

function preguntarCafe() {
    saludo("¿Quieres un café?");
}

boton.addEventListener('click', function () {
    const nombre = input.value.trim()
    document.getElementById('salida').innerHTML = ''


    if (nombre) {
        funcionPrincipal(nombre, preguntarCafe);
        input.value = ''
    } else {
        saludo('Por favor, ingresa un nombre válido')
    }
    input.focus()
})

// Permite enviar con la tecla Enter
input.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        boton.click()
    }
})


// ACTIVIDAD 2
// Función auxiliar para agregar mensajes al DOM
function agregarMensaje(texto) {
    const salida = document.getElementById('salidaOperaciones');
    const p = document.createElement('p');
    p.textContent = texto;
    p.className = 'mb-1';
    salida.appendChild(p);
}

// Función principal con callbacks
function operaciones(a, b, minora, potencias) {
    const diferencia = a - b;
    const elevado = Math.pow(a, b);
    minora(diferencia, a, b);
    potencias(elevado, a, b);
}

// Botón: ejecuta la operación
document.getElementById('operarBtn').addEventListener('click', function () {
    const inputA = document.getElementById('numeroA');
    const inputB = document.getElementById('numeroB');
    const salida = document.getElementById('salidaOperaciones');

    // Limpiar salida anterior
    salida.innerHTML = '';

    const a = parseFloat(inputA.value);
    const b = parseFloat(inputB.value);

    // Validar que sean números
    if (isNaN(a) || isNaN(b)) {
        agregarMensaje('Por favor, ingresa dos números válidos.');
        return;
    }

    // Llamar a operaciones con callbacks anónimos
    operaciones(
        a,
        b,
        function (diferencia, x, y) {
            agregarMensaje(`La diferencia entre ${x} y ${y} es: ${diferencia}`);
        },
        function (elevado, x, y) {
            agregarMensaje(`Elevando ${x} a potencia ${y} se obtiene: ${elevado}`);
        }
    );
    inputA.value = '';
inputB.value = '';
inputA.focus()
});

// Permitir Enter en los inputs
document.getElementById('numeroA').addEventListener('keypress', e => {
    if (e.key === 'Enter') document.getElementById('operarBtn').click();
});
document.getElementById('numeroB').addEventListener('keypress', e => {
    if (e.key === 'Enter') document.getElementById('operarBtn').click();
});