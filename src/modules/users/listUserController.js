import { obtenerDatos } from '../../repositories/baseRepository.js';

export const listUserControlador = async () => {
  const cuerpoTabla = document.getElementById('tabla-usuarios');
  if (!cuerpoTabla) return;

  try {
    const usuarios = await obtenerDatos('/users');
    cuerpoTabla.innerHTML = '';

    usuarios.forEach(u => {
      const fila = document.createElement('tr');
      fila.innerHTML = `
        <td>${u.id}</td>
        <td>${u.nombre}</td>
        <td>${u.email}</td>
        <td>
          <button onclick="window.location.hash = '#editUser?id=${u.id}'">Editar</button>
          <button onclick="window.location.hash = '#deleteUser?id=${u.id}'">Eliminar</button>
        </td>
      `;
      cuerpoTabla.appendChild(fila);
    });
  } catch (error) {
    cuerpoTabla.innerHTML = '<tr><td colspan="3">Error al cargar la lista.</td></tr>';
  }
};