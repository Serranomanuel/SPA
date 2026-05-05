
export const createRepository = (resource) => {

  const baseUrl = `http://localhost:3000`;
  const endpoint = `${baseUrl}/${resource}`;

  return {

    /* Obtener todos los registros */
    getAll: async () => {
      const response = await fetch(endpoint);
      return await response.json();
    },

    /** Listar por identificador */
    getById: async (id) => {
      const response = await fetch(`${endpoint}/${id}`);
      return await response.json();
    },

    /* Crear un registros registro */
    create: async (data) => {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-type': 'application/json' },
        body: JSON.stringify(data)
      });
      return await response.json();
    }
  };
}