export const editUser = () => {
  return `
    <div>
      <h1>Editar Usuario</h1>
      <form id="form-editar">
        <label>Nombre:</label><br>
        <input type="text" id="edit-nombre" name="nombre"><br><br>
        
        <label>Email:</label><br>
        <input type="email" id="edit-email" name="email"><br><br>
        
        <input type="submit" value="Guardar Cambios">
        <button type="button" onclick="window.location.hash = '#users'">Cancelar</button>
      </form>
    </div>
  `;
};