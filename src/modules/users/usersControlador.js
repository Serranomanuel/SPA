import { enviarDatos } from '../../repositories/baseRepository.js';

export const usersControlador = () => {
  const form = document.querySelector('form');
  const nameInput = document.getElementById('nombre');
  const emailInput = document.getElementById('email');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const newUser = {
      nombre: nameInput.value,
      email: emailInput.value
    };

    try {
      await enviarDatos('/users', newUser);
      alert('¡Usuario creado con éxito!');
      form.reset();
      // Redirigimos automáticamente a la lista para ver el cambio
      window.location.hash = '#listUser';
    } catch (error) {
      alert('Error al guardar el usuario.');
    }
  });
};