const LETRAS_DNI = "TRWAGMYFPDXBNJZSQVHLCKE";

function validarNombre(valor) {
  return valor.trim() ? "" : 'El campo "Nombre" es obligatorio.';
}

function validarPrimerApellido(valor) {
  return valor.trim() ? "" : 'Debe rellenar el campo "primer apellido".';
}

function validarFechaNacimiento(valor) {
  const texto = valor.trim();
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto);
  if (!match) {
    return 'El formato del campo "fecha de nacimiento" no es correcto, el formato es dd/mm/aaaa.';
  }

  const dia = Number(match[1]);
  const mes = Number(match[2]);
  const anio = Number(match[3]);
  const fecha = new Date(anio, mes - 1, dia);

  const existe =
    fecha.getFullYear() === anio &&
    fecha.getMonth() === mes - 1 &&
    fecha.getDate() === dia;
  if (!existe) return "La fecha de nacimiento no existe.";

  const hoy = new Date();
  let edad = hoy.getFullYear() - anio;
  const noCumplido =
    hoy.getMonth() < mes - 1 || (hoy.getMonth() === mes - 1 && hoy.getDate() < dia);
  if (noCumplido) edad--;

  return edad >= 18 ? "" : "Debe ser mayor de edad.";
}

function validarDNI(valor, tipoDoc = "DNI") {
  if (tipoDoc !== "DNI") return "";

  let doc = valor.trim().toUpperCase().replace(/\s+/g, "");
  if (!doc) return "Debe rellenar el campo N.º de documento.";

  // Completa con ceros a la izquierda si tiene menos de 9 caracteres
  if (doc.length < 9) doc = doc.padStart(9, "0");

  const match = /^(\d{8})([A-Z])$/.exec(doc);
  if (!match) {
    return "Si es un DNI, consta de 9 caracteres: 8 números y una letra al final.";
  }

  const letraCorrecta = LETRAS_DNI[Number(match[1]) % 23];
  return match[2] === letraCorrecta ? "" : "El DNI no es válido.";
}

function validarContrasena(pass1, pass2) {
  if (!pass1) return 'Debe rellenar el campo "contraseña".';
  if (!pass2) return 'Debe rellenar el campo "repetir contraseña".';
  if (pass1 !== pass2) return "Las contraseñas no coinciden.";
  if (pass1.length <= 12) return "La contraseña debe tener más de 12 caracteres.";
  if (!/\d/.test(pass1)) return "La contraseña debe tener al menos un número.";
  if (!/[!@#%^&*]/.test(pass1)) {
    return "La contraseña debe tener al menos un símbolo (!@#%^&*).";
  }
  return "";
}

function validarSoporte(valor) {
  return valor.trim() ? "" : 'El campo "Número de soporte/IDESP/IXESP" es obligatorio.';
}

function validarEmail(email1, email2) {
  const e1 = email1.trim();
  const e2 = email2.trim();
  if (!e1) return 'Debe rellenar el campo "Correo electrónico".';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e1)) {
    return "La dirección de correo electrónico no tiene un formato correcto.";
  }
  if (e2 !== undefined && e1 !== e2) return "Los correos electrónicos no coinciden.";
  return "";
}

function validarTelefono(valor) {
  const tel = valor.trim().replace(/\s+/g, "");
  if (!tel) return 'Debe rellenar el campo "Teléfono móvil".';
  if (!/^[6789+]/.test(tel)) return "El teléfono debe empezar por 6, 7, 8, 9 o +.";
  if (tel.replace(/\D/g, "").length < 9) {
    return "El teléfono móvil debe tener al menos 9 dígitos.";
  }
  return "";
}

function validarConsentimiento(marcado) {
  return marcado
    ? ""
    : 'Debe dar su consentimiento, en el apartado "DECLARACIONES", al tratamiento de sus datos.';
}

// --- Conexión con el formulario ---
function mostrarError(id, mensaje) {
  const el = document.getElementById(id);
  if (el) el.textContent = mensaje;
}

function validarTodo() {
  const tipoDoc = document.getElementById("tipoDocumento").value;
  const errores = [
    ["errorNombre", validarNombre(document.getElementById("nombre").value)],
    ["errorApellido1", validarPrimerApellido(document.getElementById("apellido1").value)],
    ["errorFecha", validarFechaNacimiento(document.getElementById("fecha").value)],
    ["errorDocumento", validarDNI(document.getElementById("documento").value, tipoDoc)],
    [
      "errorContrasena",
      validarContrasena(
        document.getElementById("contrasena").value,
        document.getElementById("repetirContrasena").value
      ),
    ],
    ["errorSoporte", validarSoporte(document.getElementById("soporte").value)],
    [
      "errorEmail",
      validarEmail(
        document.getElementById("email").value,
        document.getElementById("repetirEmail").value
      ),
    ],
    ["errorTelefono", validarTelefono(document.getElementById("telefono").value)],
    [
      "errorDeclaracion",
      document.getElementById("declaracion").checked
        ? ""
        : "Debe aceptar la declaración de veracidad de los datos.",
    ],
    [
      "errorConsentimiento",
      validarConsentimiento(document.getElementById("consentimiento").checked),
    ],
  ];

  // Limpia los mensajes de los campos repetidos y del resumen
  mostrarError("errorRepetirContrasena", "");
  mostrarError("errorRepetirEmail", "");
  mostrarError("resumenErrores", "");
  mostrarError("mensajeExito", "");

  let hayError = false;
  for (const [id, msg] of errores) {
    mostrarError(id, msg);
    if (msg) hayError = true;
  }

  if (hayError) {
    mostrarError("resumenErrores", "Revise los campos marcados en rojo antes de enviar.");
  }

  return !hayError;
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formulario");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validarTodo()) return;

    if (window.confirm("¿Confirmas que quieres enviar el formulario?")) {
      mostrarError("mensajeExito", "Formulario validado y enviado correctamente.");
      form.submit();
    }
  });

  form.addEventListener("reset", () => {
    document
      .querySelectorAll(".error, #resumenErrores, #mensajeExito")
      .forEach((el) => (el.textContent = ""));
  });
});
