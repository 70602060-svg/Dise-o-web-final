document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.querySelector("#form-admision");
  if (!formulario) return;

  const resumenErrores = document.querySelector("#resumen-errores");
  const estadoFormulario = document.querySelector("#estado-formulario");

  const nombreInput = formulario.querySelector("#nombre");
  const correoInput = formulario.querySelector("#correo");
  const interesInput = formulario.querySelector("#interes");

  // Reglas de validación: cada campo con su condición y su mensaje claro
  const reglas = [
    {
      campo: nombreInput,
      esValido: () => nombreInput.value.trim().length >= 3,
      mensaje: "Ingresa tu nombre completo (mínimo 3 caracteres).",
    },
    {
      campo: correoInput,
      esValido: () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correoInput.value.trim()),
      mensaje: "Ingresa un correo electrónico válido, por ejemplo: nombre@correo.com.",
    },
    {
      campo: interesInput,
      esValido: () => interesInput.value.trim() !== "",
      mensaje: "Selecciona una línea de interés para orientarte mejor.",
    },
  ];

  // Marca el campo como válido/inválido y actualiza el mensaje asociado (aria-describedby)
  const validarRegla = ({ campo, esValido, mensaje }) => {
    const feedback = document.getElementById(`error-${campo.id}`);
    const valido = esValido();
    campo.classList.toggle("is-invalid", !valido);
    campo.classList.toggle("is-valid", valido);
    campo.setAttribute("aria-invalid", String(!valido));
    if (feedback) feedback.textContent = valido ? "" : mensaje;
    return valido;
  };

  // Retroalimentación inmediata: una vez marcado un error, se actualiza mientras el usuario lo corrige.
  // (No se valida al salir del campo: el mensaje desplazaría el botón y podría perderse el clic en "Enviar".)
  reglas.forEach((regla) => {
    const eventoCambio = regla.campo.tagName === "SELECT" ? "change" : "input";
    regla.campo.addEventListener(eventoCambio, () => {
      if (regla.campo.classList.contains("is-invalid")) validarRegla(regla);
    });
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    resumenErrores.className = "";
    resumenErrores.textContent = "";
    estadoFormulario.className = "";
    estadoFormulario.textContent = "";

    const resultados = reglas.map((regla) => ({ regla, valido: validarRegla(regla) }));
    const invalidos = resultados.filter((r) => !r.valido);

    if (invalidos.length > 0) {
      const n = invalidos.length;
      resumenErrores.className = "alert alert-danger mt-3";
      resumenErrores.textContent =
        n === 1
          ? "Hay 1 campo por corregir antes de enviar tu solicitud."
          : `Hay ${n} campos por corregir antes de enviar tu solicitud.`;
      invalidos[0].regla.campo.focus();
      return;
    }

    estadoFormulario.className = "alert alert-success mt-3";
    estadoFormulario.textContent = `Gracias, ${nombreInput.value.trim()}. Tu consulta sobre el programa ha sido registrada.`;

    formulario.reset();
    reglas.forEach(({ campo }) => {
      campo.classList.remove("is-valid", "is-invalid");
      campo.removeAttribute("aria-invalid");
    });
  });
});
