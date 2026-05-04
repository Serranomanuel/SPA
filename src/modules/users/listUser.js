export const listUser = () => {
  return `
    <div>
      <h1>Lista de Usuarios Registrados</h1>
      <button onclick="window.location.hash = '#users'">+ Añadir Nuevo Usuario</button>
      <br><br>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody id="tabla-usuarios">
          <tr><td colspan="3">Cargando datos...</td></tr>
        </tbody>
      </table>
    </div>
  `;
};