// Arreglo para guardar el historial de números evaluados
let historial = [];

// Función principal que evalúa el número recibido como argumento
function evaluarNumero(numero) {
  // Validar que el número no sea demasiado alto
  if (numero > 1000) {
    return { mensaje: "Número demasiado alto", color: "#b0a09a" };
  }

  // Estructuras de control para clasificar el número
  if (numero < 0) {
    return { mensaje: "Número negativo", color: "#e07080" };      // rojo pastel
  } else if (numero >= 0 && numero <= 10) {
    return { mensaje: "Número pequeño", color: "#7aace0" };       // azul pastel
  } else if (numero >= 11 && numero <= 50) {
    return { mensaje: "Número mediano", color: "#e0a870" };       // naranja pastel
  } else {
    return { mensaje: "Número grande", color: "#72c08a" };        // verde pastel
  }
}

// Función que se ejecuta al presionar el botón Evaluar
function evaluar() {
  const input = document.getElementById("inputNumero");
  const valor = input.value.trim();

  // Validación: campo vacío
  if (valor === "") {
    mostrarResultado("Por favor ingresa un número", "#b0a09a");
    return;
  }

  // Validación: no es numérico
  if (isNaN(valor)) {
    mostrarResultado("Entrada no válida", "#b0a09a");
    return;
  }

  // Convertir a número y evaluar
  const numero = Number(valor);
  const resultado = evaluarNumero(numero);

  // Muestra el resultado con color correspondiente
  mostrarResultado(resultado.mensaje, resultado.color);

  // Guarda el historial solo si pasa todas las validaciones y no es "demasiado alto"
  if (numero <= 1000) {
    historial.push(numero);
    actualizarHistorial();
  }
}

// Función para mostrar el resultado en pantalla con color
function mostrarResultado(mensaje, color) {
  const resultado = document.getElementById("resultado");
  resultado.textContent = mensaje;
  resultado.style.color = color;
}

// Función para actualizar la lista de historial, el contador y el número mayor
function actualizarHistorial() {
  const lista = document.getElementById("listaHistorial");
  const contador = document.getElementById("contador");
  const mayor = document.getElementById("mayor");

  // Limpiar la lista actual
  lista.innerHTML = "";

  // Agrega cada número como elemento <li>
  historial.forEach((num) => {
    const li = document.createElement("li");
    li.textContent = num;
    lista.appendChild(li);
  });

  // Muestra cuántos números se han evaluado
  contador.textContent = `Números evaluados: ${historial.length}`;

  // Muestra el número mayor ingresado usando Math.max y spread operator
  mayor.textContent = `Número mayor ingresado: ${Math.max(...historial)}`;
}

// Función para limpiar todo al presionar el botón Limpiar
function limpiar() {
  // Vacia el input
  document.getElementById("inputNumero").value = "";

  // Borrar el mensaje de resultado
  const resultado = document.getElementById("resultado");
  resultado.textContent = "";
  resultado.style.color = "";

  // Vacia el arreglo y el historial
  historial = [];
  document.getElementById("listaHistorial").innerHTML = "";

  // Resetea el contador y mayor
  document.getElementById("contador").textContent = "Números evaluados: 0";
  document.getElementById("mayor").textContent = "Número mayor ingresado: —";
}