const form = document.getElementById('formMatricula');
const mensaje = document.getElementById('mensaje');
const tabla = document.querySelector('#tablaEstudiantes tbody');
const btnLimpiar = document.getElementById('limpiar');
let contador = 1;

form.addEventListener('submit', e => {
  e.preventDefault();
  mensaje.textContent = "";

  const nombre = document.getElementById('nombre').value.trim();
  const cedula = document.getElementById('cedula').value.trim();
  const fecha = document.getElementById('fecha').value;
  const grado = document.getElementById('grado').value;
  const encargado = document.getElementById('encargado').value.trim();
  const telefono = document.getElementById('telefono').value.trim();
  const correo = document.getElementById('correo').value.trim();
  const seccion = document.querySelector('input[name="seccion"]:checked')?.value || "";

  if (!nombre || !cedula || !encargado || !telefono) {
    mensaje.textContent = "Por favor complete los campos obligatorios (*)";
    return;
  }

  const fila = document.createElement('tr');
  fila.innerHTML = `
    <td>${contador++}</td>
    <td>${nombre}</td>
    <td>${cedula}</td>
    <td>${fecha || '-'}</td>
    <td>${grado || '-'}</td>
    <td>${encargado}</td>
    <td>${telefono}</td>
    <td>${correo || '-'}</td>
    <td>${seccion || '-'}</td>
  `;

  tabla.appendChild(fila);
  form.reset();
});

btnLimpiar.addEventListener('click', () => {
  form.reset();
  mensaje.textContent = "";
});
