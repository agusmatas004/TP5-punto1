const botonIniciar = document.getElementById("startBtn");
const botonEnviar = document.getElementById("sendBtn");
const inputNumero = document.getElementById("guessInput");
const mensaje = document.getElementById("message");

let numeroSecreto = null;

botonIniciar.addEventListener("click", () => {
  numeroSecreto = Math.floor(Math.random() * 100) + 1;
  inputNumero.value = "";
  mensaje.className = "alert alert-info mt-4";
  mensaje.textContent = "¡Juego iniciado! Ingresa un número del 1 al 100.";
  mensaje.classList.remove("d-none");
  window.alert("¡Comenzó el juego! Se generó un número aleatorio del 1 al 100.");
});

botonEnviar.addEventListener("click", () => {
  if (numeroSecreto === null) {
    window.alert("Primero debes comenzar el juego.");
    return;
  }

  const intentoUsuario = Number(inputNumero.value);

  if (!Number.isInteger(intentoUsuario) || intentoUsuario < 1 || intentoUsuario > 100) {
    window.alert("Ingresa un número válido del 1 al 100.");
    return;
  }

  if (intentoUsuario === numeroSecreto) {
    mensaje.className = "alert alert-success mt-4";
    mensaje.textContent = "¡Correcto! Adivinaste el número mágico.";
    window.alert("¡Adivinaste el número mágico!");
  } else if (intentoUsuario < numeroSecreto) {
    mensaje.className = "alert alert-warning mt-4";
    mensaje.textContent = "El número es mayor.";
    window.alert("El número que ingresaste es menor al número mágico.");
  } else {
    mensaje.className = "alert alert-warning mt-4";
    mensaje.textContent = "El número es menor.";
    window.alert("El número que ingresaste es mayor al número mágico.");
  }
});
