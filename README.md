# Actividades de JavaScript: Callbacks y Manipulación del DOM

Este proyecto implementa dos actividades educativas que combinan el uso de **funciones callback** en JavaScript con la **manipulación del Document Object Model (DOM)**, cumpliendo con el objetivo de:

> **Reconocer los elementos fundamentales del DOM y los mecanismos para la manipulación de elementos en un documento HTML.**

Ambas actividades se ejecutan mediante interacción del usuario (botones), muestran resultados directamente en la página web, y están diseñadas con una interfaz limpia usando **Bootstrap 5**.

---

## 📌 Actividad 1: Saludo con Callback

### Objetivo
Crear una función principal que:
- Muestre un saludo personalizado ("Buenos días `[nombre]`").
- Llame a una función callback que pregunte: "¿Quieres un café?".

### Funcionamiento
1. El usuario ingresa su nombre en un campo de texto.
2. Al hacer clic en el botón **"Saludar"** (o presionar `Enter`):
   - Se muestra el saludo en la página.
   - Inmediatamente se ejecuta la función callback y se muestra la pregunta del café.
3. El campo de nombre se limpia automáticamente tras la interacción.

### Estructura clave
```js
function funcionPrincipal(nombre, callback) {
  // Muestra "Buenos días [nombre]" en el DOM
  callback(); // Ejecuta la función que muestra "¿Quieres un café?"
}
```

## 📌 Actividad 2: Operaciones Matemáticas con Callbacks

### Objetivo
Crear una función `operaciones(a, b, minora, potencias)` que:
- Calcule la diferencia (`a - b`) y la potencia (`a^b`).
- Pase estos resultados a dos funciones callback.
- Muestre mensajes dinámicos en la página como:
  - `"La diferencia entre 5 y 3 es: 2"`
  - `"Elevando 5 a potencia 3 se obtiene: 125"`

Los mensajes se adaptan automáticamente a cualquier par de números ingresados.

### Funcionamiento
1. El usuario ingresa dos números (`a` y `b`).
2. Al hacer clic en **"Calcular"** (o presionar `Enter`):
   - Se validan los valores (deben ser números).
   - Se ejecuta `operaciones()` con dos callbacks anónimos.
   - Se muestran los mensajes formateados en la página.
3. Los campos de entrada se limpian tras el cálculo.

### Estructura clave
```js
function operaciones(a, b, minora, potencias) {
  const diferencia = a - b;
  const elevado = Math.pow(a, b);
  minora(diferencia, a, b);   // Callback con contexto completo
  potencias(elevado, a, b);   // para mensajes dinámicos
}
```
Nota: Aunque el enunciado original pasaba solo el resultado a los callbacks, se amplió la firma a tres parámetros (resultado, a, b) para permitir la generación de mensajes completos, lo cual es necesario para cumplir con el objetivo comunicacional del ejercicio. 

### 🛠️ Tecnologías utilizadas
- HTML5: Estructura semántica del documento.
- CSS + Bootstrap 5: Diseño responsive y componentes estilizados.
- JavaScript (ES6):
- Funciones callback
- Manipulación del DOM (getElementById, createElement, appendChild)
- Manejo de eventos (addEventListener, keypress)
- Validación de entradas


### ▶️ Cómo usar
Abre el archivo index.html en un navegador moderno.
Actividad 2:
Ingresa dos números.
Haz clic en "Calcular" o presiona Enter.
Los resultados aparecerán inmediatamente en la página.
No requiere servidor: funciona directamente desde el sistema de archivos. 
