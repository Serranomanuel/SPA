import { createRepository } from "../../repositories/BaseRepository";

export const listUsersController = async () => {
  const userRepo = createRepository('users');
  const tablaUsuarios = document.querySelector('table');
  // Metodo para consultar los usuarios en el backend
  const usuarios = async () => {
    return userRepo.getAll();
  }
  // metodo para confgurar la tabla de usuarios
  const tabla = async (data) => {
    const tbody = tablaUsuarios.querySelector('tbody');

    const contenido = data.map(({ id, name, email }) => {
      return `
      <tr>
        <td>${id}</td>
        <td>${name ?? ""}</td>
        <td>${email ?? ""}</td>
        <td>
        <button class="edit" data-id=${id}>Editar</button>
        <button class="delete" data-id=${id}>Eliminar</button>
        </td>
      </tr>
      `
    }).join('');

    tbody.innerHTML = contenido

  }
  let listado = await usuarios()
  tabla(listado);


  tablaUsuarios.addEventListener('click', (e) => {
    console.log(e.target);

    let id;
    if (e.target.closest('.edit')) {
      id = e.target.dataset.id;
      console.log(`Botón para editar: ${id}`);
      window.location.hash = `#/users/edit/${id}`;
    }
    if (e.target.closest('.delete')) {
      id = e.target.dataset.id;
      let permiso = confirm(`Desea eliminar el usuario con el ID: ${id}`)
      if (permiso) {
        console.log(`Botón para eliminar:  ${id}`);
      }
    }
  })
}