// Definimos la URL base aquí para no repetirla. 
// Luego la podrás cambiar por la ruta de tu servidor local (ej. http://localhost:3000/api)
const baseUrl = 'http://localhost:3000';

export const enviarDatos = async (endpoint, data) => {
  try {
    const respuesta = await fetch(`${baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
        // Si más adelante usas JWT, aquí añadirías: 'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data)
    });

    // Si la respuesta no es OK (ej. un error 400 o 500), lanzamos un error
    if (!respuesta.ok) {
      throw new Error(`Error en la petición: ${respuesta.status}`);
    }

    // Retornamos la respuesta del servidor ya procesada en JSON
    return await respuesta.json(); 
  } catch (error) {
    console.error(`Error en apiRepository al llamar a ${endpoint}:`, error);
    // Relanzamos el error para que el controlador que llamó a esta función decida qué hacer (ej. mostrar una alerta)
    throw error; 
  }
}; 

export const obtenerDatos = async (endpoint) => {
  try {
    const respuesta = await fetch(`${baseUrl}${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!respuesta.ok) {
      throw new Error(`Error en la petición: ${respuesta.status}`);
    }

    return await respuesta.json();
  } catch (error) {
    console.error(`Error en apiRepository al llamar a ${endpoint}:`, error);
    throw error;
  }
};

export const actualizarDatos = async (endpoint, data) => {
  try {
    const respuesta = await fetch(`${baseUrl}${endpoint}`, { 
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    if (!respuesta.ok) {
      throw new Error(`Error en la petición: ${respuesta.status}`);
    }

    return await respuesta.json();
  } catch (error) {
    console.error(`Error en apiRepository al llamar a ${endpoint}:`, error);
    throw error;
  }
};
export const eliminarDatos = async (endpoint) => { 
  try {
    const respuesta = await fetch(`${baseUrl}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!respuesta.ok) {
      throw new Error(`Error en la petición: ${respuesta.status}`);
    }

    return await respuesta.json();
  } catch (error) {
    console.error(`Error en apiRepository al llamar a ${endpoint}:`, error);
    throw error;
  }
};