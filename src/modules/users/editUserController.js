import { obtenerDatos, actualizarDatos } from '../../repositories/baseRepository.js';

export const editUserControlador = async () => {
  // Obtenemos el ID de la URL (ejemplo: #editUser?id=1)
  const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);
  const id = urlParams.get('id');
  
  const formulario = document.getElementById('form-editar');
  const inputNombre = document.getElementById('edit-nombre');
  const inputEmail = document.getElementById('edit-email');

  if (!id) {
    alert("No se proporcionó un ID de usuario");
    window.location.hash = '#users';
    return;
  }

  // 1. Cargamos los datos actuales del usuario para que el form no esté vacío
  try {
    const usuario = await obtenerDatos(`/users/${id}`);
    inputNombre.value = usuario.nombre;
    inputEmail.value = usuario.email;
  } catch (error) {
    alert("Error al cargar el usuario");
  }

  // 2. Lógica para guardar los cambios
  formulario.addEventListener('submit', async (e) => {
    e.preventDefault();
    const datosActualizados = {
      nombre: inputNombre.value,
      email: inputEmail.value
    };

    try {
      await actualizarDatos('/users', id, datosActualizados);
      alert("Usuario actualizado con éxito");
      window.location.hash = '#users'; // Volvemos a la lista
    } catch (error) {
      alert("Error al actualizar");
    }
  });
};