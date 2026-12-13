// Autocompleta el curso en el formulario cuando el usuario hace clic en "Inscribirse"
function seleccionarCurso(nombreCurso) {
  const selectCurso = document.getElementById('curso');
  if (selectCurso) {
    selectCurso.value = nombreCurso;
  }
}

// Manejo básico del envío del formulario de inscripción para la demostración
document.getElementById('formInscripcion').addEventListener('submit', function (event) {
  event.preventDefault();

  const nombre = document.getElementById('nombre').value.trim();
  const curso = document.getElementById('curso').value;
  const horario = document.getElementById('horario').value;
  const feedback = document.getElementById('formFeedback');

  feedback.textContent = `¡Gracias, ${nombre}! Tu solicitud de inscripción para "${curso}" en el turno "${horario}" ha sido registrada correctamente.`;
  this.reset();
});