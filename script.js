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
// Control del menú desplegable móvil y cierre automático al seleccionar un enlace
const menuToggleBtn = document.getElementById('menu-toggle');
const mobileMenuEl = document.getElementById('mobile-menu');
const iconHamburger = document.getElementById('icon-hamburger');
const iconClose = document.getElementById('icon-close');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

if (menuToggleBtn && mobileMenuEl) {
    const actualizarEstadoMenu = (estaAbierto) => {
        mobileMenuEl.classList.toggle('hidden', !estaAbierto);
        menuToggleBtn.setAttribute('aria-expanded', String(estaAbierto));
        iconHamburger?.classList.toggle('hidden', estaAbierto);
        iconClose?.classList.toggle('hidden', !estaAbierto);
    };

    menuToggleBtn.addEventListener('click', () => {
        const estaOculto = mobileMenuEl.classList.contains('hidden');
        actualizarEstadoMenu(estaOculto);
    });

    mobileNavLinks.forEach((enlace) => {
        enlace.addEventListener('click', () => {
            actualizarEstadoMenu(false);
        });
    });
}
// 1) Modal "Más información" en el Hero
const modalInfo = document.getElementById('modal-info');
const cerrarModalInfoBtn = document.getElementById('cerrar-modal-info');
const cerrarModalSecundarioBtn = document.getElementById('btn-cerrar-modal-secundario');
const irAContactoModal = document.getElementById('ir-a-contacto-modal');

// Busca el botón o enlace del Hero cuyo texto sea "Más información"
const abrirModalBtn = Array.from(document.querySelectorAll('main a, main button, section a, section button'))
    .find((el) => el.textContent.trim().toLowerCase() === 'más información');

const abrirModal = (evento) => {
    if (evento) evento.preventDefault();
    if (!modalInfo) return;
    modalInfo.classList.remove('hidden');
    modalInfo.classList.add('flex');
    document.body.classList.add('overflow-hidden');
};

const cerrarModal = () => {
    if (!modalInfo) return;
    modalInfo.classList.add('hidden');
    modalInfo.classList.remove('flex');
    document.body.classList.remove('overflow-hidden');
};

abrirModalBtn?.addEventListener('click', abrirModal);
cerrarModalInfoBtn?.addEventListener('click', cerrarModal);
cerrarModalSecundarioBtn?.addEventListener('click', cerrarModal);

// Cerrar al hacer clic en el fondo oscuro semitransparente
modalInfo?.addEventListener('click', (evento) => {
    if (evento.target === modalInfo) {
        cerrarModal();
    }
});

// Cerrar con la tecla Escape
document.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape' && modalInfo && !modalInfo.classList.contains('hidden')) {
        cerrarModal();
    }
});

// 2) Scroll suave hacia #contacto desde el enlace de la modal y el botón flotante
const desplazarAContacto = (evento) => {
    const destino = document.getElementById('contacto');
    if (!destino) return;
    evento.preventDefault();
    cerrarModal();
    destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

irAContactoModal?.addEventListener('click', desplazarAContacto);
document.getElementById('btn-flotante-contacto')?.addEventListener('click', desplazarAContacto);