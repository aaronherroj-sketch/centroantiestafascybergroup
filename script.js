// --- CAMBIO DE SECCIONES ---
function mostrarSeccion(id) {
  document.querySelectorAll('.seccion').forEach(sec => sec.classList.remove('activa'));
  document.getElementById(id).classList.add('activa');
}

// --- BANCO DE PREGUNTAS BASADAS EN SITUACIONES REALES ---
const bancoPreguntas = [
  { pregunta: "Recibes un mensaje de tu banco diciendo que debes actualizar tus datos desde un enlace. ¿Qué haces?", opciones: ["Abres el enlace y completas tus datos", "Verificas directamente con el banco o en su app oficial", "Ignoras el mensaje y lo borras"], correcta: 1, retro: "Nunca abras enlaces de correos o mensajes sospechosos, contacta al banco directamente." },
  { pregunta: "Un amigo te escribe por WhatsApp diciendo que necesita dinero urgente. ¿Qué haces?", opciones: ["Envías el dinero inmediatamente", "Verificas con una llamada si realmente es él", "Bloqueas el número sin más"], correcta: 1, retro: "Antes de enviar dinero, llama o confirma por otro medio si es realmente tu amigo." },
  { pregunta: "Encuentras una oferta en redes sociales que promete duplicar tu dinero. ¿Qué haces?", opciones: ["Inviertes de inmediato", "Investigas si la empresa está registrada", "Compartes la publicación con tus amigos"], correcta: 1, retro: "Desconfía de las ofertas que prometen ganancias rápidas, podrían ser estafas piramidales." },
  { pregunta: "Recibes un correo que dice que ganaste un premio, pero debes pagar un pequeño envío. ¿Qué haces?", opciones: ["Pagas para recibir el premio", "Ignoras el mensaje o lo reportas", "Compartes el mensaje para que otros participen"], correcta: 1, retro: "Si te piden dinero por un premio, es una estafa. No pagues nada." },
  { pregunta: "Te llega un SMS diciendo que tu paquete está retenido y debes hacer clic en un enlace. ¿Qué haces?", opciones: ["Das clic y completas la información", "Contactas directamente a la empresa de envíos", "Esperas otro mensaje"], correcta: 1, retro: "No abras enlaces en mensajes sospechosos. Llama a la empresa para verificar." },
  { pregunta: "Estás comprando en línea y el sitio no tiene HTTPS. ¿Qué haces?", opciones: ["Compras igual, no importa", "Cierras la página y buscas otra segura", "Intentas usar PayPal para mayor seguridad"], correcta: 1, retro: "Nunca ingreses tus datos en sitios sin HTTPS, busca uno seguro." },
  { pregunta: "Un desconocido te ofrece un trabajo fácil por redes sociales, pero pide tus datos personales. ¿Qué haces?", opciones: ["Le envías los datos para aplicar", "Verificas si la empresa es real y contactas por medios oficiales", "Bloqueas el perfil y lo reportas"], correcta: 2, retro: "Nunca compartas datos con desconocidos. Reporta perfiles sospechosos." },
  { pregunta: "Recibes una llamada diciendo que ganaste un premio y te piden tu número de cuenta. ¿Qué haces?", opciones: ["Lo das para recibir el dinero", "Pides que te llamen después", "Cuelgas y reportas el número"], correcta: 2, retro: "Nunca des tus datos bancarios por teléfono. Cuelga y reporta la llamada." },
  { pregunta: "Un sitio web te pide tus claves para confirmar tu identidad. ¿Qué haces?", opciones: ["Las escribes sin problema", "Verificas que sea el sitio oficial", "Cierras la página y cambias tus contraseñas"], correcta: 2, retro: "Ningún sitio o empresa legítima pedirá tus contraseñas." },
  { pregunta: "Tu antivirus te muestra una alerta de amenaza. ¿Qué haces?", opciones: ["Ignoras el mensaje", "Permites que el antivirus elimine la amenaza", "Desinstalas el antivirus"], correcta: 1, retro: "Deja que el antivirus elimine el archivo o amenaza detectada." },
  { pregunta: "Recibes un mensaje de alguien que dice ser soporte técnico y pide acceso remoto a tu computador. ¿Qué haces?", opciones: ["Le das acceso", "Le pides una prueba de identidad", "Rechazas y terminas la conversación"], correcta: 2, retro: "Nunca permitas acceso remoto a desconocidos. Podrían robar tu información." },
  { pregunta: "Una página te pide aceptar permisos de cámara y micrófono sin necesidad. ¿Qué haces?", opciones: ["Los aceptas para continuar", "Rechazas los permisos innecesarios", "Recargas la página"], correcta: 1, retro: "No concedas permisos que no sean necesarios para el uso del sitio." },
  { pregunta: "Un correo te pide confirmar tu cuenta con urgencia. ¿Qué haces?", opciones: ["Abres el enlace y sigues las instrucciones", "Verificas si el remitente es oficial", "Reenvías el mensaje a tus contactos"], correcta: 1, retro: "Los estafadores crean urgencia para que no pienses. Verifica siempre la fuente." },
  { pregunta: "Encuentras una aplicación fuera de la tienda oficial que parece interesante. ¿Qué haces?", opciones: ["La instalas igual", "La revisas con un antivirus", "Solo instalas apps desde tiendas oficiales"], correcta: 2, retro: "Descarga solo desde tiendas oficiales como Play Store o App Store." },
  { pregunta: "Un contacto nuevo te ofrece ganar dinero fácil invirtiendo en criptomonedas. ¿Qué haces?", opciones: ["Le crees y depositas", "Le preguntas más detalles", "Desconfías y no envías dinero"], correcta: 2, retro: "Las inversiones reales no garantizan ganancias inmediatas. Sospecha de lo contrario." },
  { pregunta: "Te llega un mensaje que parece del gobierno pidiendo tu número de cédula. ¿Qué haces?", opciones: ["Lo envías sin problema", "Verificas si es una fuente oficial del gobierno", "Compartes el mensaje"], correcta: 1, retro: "Nunca compartas tu número de cédula sin confirmar la fuente." },
  { pregunta: "Te llega una oferta de trabajo por correo, pero el dominio no coincide con la empresa. ¿Qué haces?", opciones: ["Respondes el correo", "Ignoras el mensaje o lo reportas", "Lo reenvías a tus amigos"], correcta: 1, retro: "Si el correo no usa el dominio oficial, probablemente sea una estafa." },
  { pregunta: "Un amigo te manda un enlace y dice 'mira este video tuyo'. ¿Qué haces?", opciones: ["Lo abres para ver qué es", "Le preguntas si realmente lo envió", "Lo compartes"], correcta: 1, retro: "Verifica con tu amigo. Muchos virus se propagan así." },
  { pregunta: "Te llega un mensaje diciendo que debes pagar impuestos atrasados con un enlace. ¿Qué haces?", opciones: ["Pagas inmediatamente", "Verificas con la DIAN o entidad oficial", "Ignoras el mensaje"], correcta: 1, retro: "Verifica siempre desde la página oficial, no desde enlaces desconocidos." },
  { pregunta: "Una persona te ofrece venderte un producto a mitad de precio y solo acepta transferencias. ¿Qué haces?", opciones: ["Aceptas y pagas rápido", "Pides comprobantes y verificas identidad", "Le propones pagar después"], correcta: 1, retro: "Nunca pagues sin verificar al vendedor. Pide comprobantes o referencias." },
  { pregunta: "Te llega un mensaje que parece ser de una empresa reconocida, pero el correo termina en @gmail.com. ¿Qué haces?", opciones: ["Respondes al correo", "Desconfías y no compartes información", "Le reenvías el mensaje a tus contactos"], correcta: 1, retro: "Las empresas legítimas no usan correos gratuitos como Gmail o Yahoo." },
  { pregunta: "Un sitio web te pide tus datos para un supuesto sorteo. ¿Qué haces?", opciones: ["Participas ingresando tu información", "Verificas si el concurso es real en la página oficial", "Compartes el enlace"], correcta: 1, retro: "Verifica siempre la autenticidad de los concursos antes de participar." },
  { pregunta: "Te llega una factura de un servicio que no contrataste. ¿Qué haces?", opciones: ["Pagas para evitar problemas", "Contactas al servicio al cliente oficial", "Ignoras el mensaje"], correcta: 1, retro: "Nunca pagues algo que no reconoces. Llama al servicio oficial." },
  { pregunta: "Una página te pide registrar tu huella o rostro sin motivo. ¿Qué haces?", opciones: ["Lo haces para probar", "Verificas si la solicitud es legítima", "Ignoras la página"], correcta: 1, retro: "No compartas datos biométricos sin saber para qué se usarán." },
];

// --- SELECCIÓN ALEATORIA SIN REPETICIONES ---
function generarPreguntasAleatorias(cantidad = 10) {
  const preguntas = [];
  const copia = [...bancoPreguntas];
  while (preguntas.length < cantidad && copia.length > 0) {
    const index = Math.floor(Math.random() * copia.length);
    preguntas.push(copia.splice(index, 1)[0]);
  }
  return preguntas;
}

// --- MOSTRAR TEST ---
function mostrarTest() {
  const testContainer = document.getElementById("testContainer");
  testContainer.innerHTML = "";
  const preguntas = generarPreguntasAleatorias(10);

  preguntas.forEach((p, i) => {
    const div = document.createElement("div");
    div.classList.add("pregunta");
    div.innerHTML = `
      <p><strong>${i + 1}. ${p.pregunta}</strong></p>
      ${p.opciones.map((op, j) => `
        <label><input type="radio" name="preg${i}" value="${j}"> ${op}</label><br>
      `).join("")}
      <p class="retro" id="retro${i}"></p>
    `;
    testContainer.appendChild(div);
  });

  document.getElementById("resultado").textContent = "";
}

document.getElementById("reiniciarTest").addEventListener("click", mostrarTest);

// --- RETROALIMENTACIÓN Y PUNTAJE ---
document.getElementById("testContainer").addEventListener("change", e => {
  if (!e.target.name.startsWith("preg")) return;
  const index = parseInt(e.target.name.replace("preg", ""));
  const valor = parseInt(e.target.value);
  const preguntaDiv = document.querySelectorAll(".pregunta")[index];
  const texto = preguntaDiv.querySelector("strong").textContent.split(". ")[1];
  const pregunta = bancoPreguntas.find(p => p.pregunta === texto);
  const retro = preguntaDiv.querySelector(".retro");

  if (valor === pregunta.correcta) {
    retro.textContent = "Correcto. " + pregunta.retro;
    retro.style.color = "green";
  } else {
    retro.textContent = "Incorrecto. " + pregunta.retro;
    retro.style.color = "red";
  }
});

// --- TEST PERSONAL ---
const preguntasPersonales = [
  "¿Has compartido información personal en redes sociales?",
  "¿Has hecho clic en enlaces sin verificar el remitente?",
  "¿Usas contraseñas simples o repetidas?",
  "¿Has enviado dinero a desconocidos?",
  "¿Has recibido ofertas demasiado buenas para ser verdad?",
  "¿Verificas siempre la autenticidad de los correos?",
  "¿Usas autenticación en dos pasos?",
  "¿Has descargado programas fuera de tiendas oficiales?",
  "¿Has recibido llamadas pidiendo datos personales?",
  "¿Has confiado en mensajes de desconocidos?",
];

const contPersonal = document.getElementById('testPersonal');
preguntasPersonales.forEach((preg, i) => {
  const div = document.createElement('div');
  div.innerHTML = `
    <p>${i + 1}. ${preg}</p>
    <label><input type='radio' name='pers${i}' value='si'> Sí</label>
    <label><input type='radio' name='pers${i}' value='no'> No</label>
  `;
  contPersonal.appendChild(div);
});

document.getElementById('evaluarPersonal').addEventListener('click', () => {
  let riesgo = 0;
  preguntasPersonales.forEach((_, i) => {
    const res = document.querySelector(`input[name='pers${i}']:checked`);
    if (res && res.value === 'si') riesgo++;
  });

  const salida = document.getElementById('resultadoPersonal');
  if (riesgo <= 3) salida.textContent = "Riesgo bajo: mantén tus buenos hábitos digitales.";
  else if (riesgo <= 7) salida.textContent = "Riesgo medio: refuerza tus prácticas de seguridad.";
  else salida.textContent = "Riesgo alto: podrías ser víctima de una estafa, revisa tus hábitos digitales.";
});

// --- REPORTE ---
document.getElementById('formReporte').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('mensajeReporte').textContent =
    "✅ Tu reporte ha sido enviado correctamente. Las autoridades revisarán la información.";
  e.target.reset();
});

// --- INICIALIZAR ---
mostrarTest();
