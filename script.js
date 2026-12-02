// Obtiene la referencia al elemento <form> mediante su id "formulario-contacto".
const formulario = document.getElementById('formulario-contacto');
// Obtiene la referencia al campo de entrada del nombre por su id "nombre".
const inputNombre = document.getElementById('nombre');
// Obtiene la referencia al campo de entrada del correo por su id "correo".
const inputCorreo = document.getElementById('correo');
// Obtiene la referencia al campo de texto del mensaje por su id "mensaje".
const inputMensaje = document.getElementById('mensaje');
// Obtiene la referencia al contenedor donde se mostrará el mensaje de respuesta.
const contenedorRespuesta = document.getElementById('respuesta-formulario');

// Registra un oyente para el evento "submit" cuando el usuario intenta enviar el formulario.
formulario.addEventListener('submit', (evento) => {
  // Evita que el navegador recargue la página al enviar el formulario.
  evento.preventDefault();

  // Lee el valor del campo nombre y elimina espacios en blanco al inicio y al final.
  const nombre = inputNombre.value.trim();
  // Lee el valor del campo correo y elimina espacios en blanco innecesarios.
  const correo = inputCorreo.value.trim();
  // Lee el valor del campo mensaje y elimina espacios en blanco innecesarios.
  const mensaje = inputMensaje.value.trim();

  // Verifica si alguno de los tres campos quedó vacío después de quitar espacios.
  if (!nombre || !correo || !mensaje) {
    // Muestra un aviso en el contenedor si falta completar algún campo.
    contenedorRespuesta.textContent = 'Por favor, completa todos los campos antes de enviar.';
    // Hace visible el contenedor de respuesta quitando la clase "hidden" de Tailwind.
    contenedorRespuesta.classList.remove('hidden');
    // Detiene la ejecución de la función para no continuar con el envío simulado.
    return;
  }

  // Escribe un mensaje personalizado usando el nombre ingresado por el usuario.
  contenedorRespuesta.textContent = `¡Tu mensaje es valioso para nosotros, ${nombre}! Tu mensaje será revisado.`;
  // Asegura que el contenedor de respuesta sea visible en pantalla.
  contenedorRespuesta.classList.remove('hidden');

  // Restablece y limpia todos los campos del formulario.
  formulario.reset();
});