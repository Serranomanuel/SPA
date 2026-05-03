// Se definen las importaciones
import { createRepository } from "../../repositories/BaseRepository";

export const usersController = () => {
  // Se definen las variables
  const userRepo = createRepository('users');
  const fomulario = document.querySelector('form');
  const name = document.querySelector('#nombre');
  const email = document.querySelector('#email');

  // Se definen los metodos
  const validar = () => {
    name.classList.remove('error')
    email.classList.remove('error')
    const error = {
      esValido: true,
      errros: []
    };
    if (name.value == "") {
      name.classList.add('error')
      error.esValido = false
      error.errros.push("El nombre es obligatorio")
    }
    if (email.value == "") {
      email.classList.add('error')
      error.esValido = false
      error.errros.push("El correo es obligatorio")
    }
    return error;
  }

  const guardarUser = async () => {
    event.preventDefault();
    const { esValido } = validar()
    if (esValido) {
      const newUser = {
        name: name.value,
        email: email.value
      }
      const response = await userRepo.create(newUser);
      if (response) {
        window.location.hash = '#users-lista';
      }
    }
  }

  // Se definen los eventos
  fomulario.addEventListener('submit', guardarUser)
}