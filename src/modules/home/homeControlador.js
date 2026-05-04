// Importamos nuestro método del repositorio
import { enviarDatos } from '../../repositories/baseRepository.js';

export const homeControlador = () => {
  const formulario = document.querySelector('form');

  // Buena práctica: asegurarnos de que el formulario exista antes de añadir eventos
  if (!formulario) return;

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault(); 

    // Extraemos la información
    const formData = new FormData(formulario);
    const data = Object.fromEntries(formData.entries());
    
    try {
      // Usamos el método reutilizable indicando a qué ruta (endpoint) enviarlo
      const respuestaServidor = await enviarDatos('/users', data);
      
      console.log("Respuesta procesada:", respuestaServidor);
      alert("¡Formulario enviado con éxito!");
      formulario.reset(); 
      
    } catch (error) {
      // Si la promesa falla (el error que relanzamos en el repositorio), cae aquí
      alert("Hubo un problema al enviar la información al servidor.");
    }
  });
};