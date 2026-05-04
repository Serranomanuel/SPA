export const deleteUser = () => {
  return `
    <div style="border: 2px solid red; padding: 20px; text-align: center;">
      <h1>¿Eliminar este usuario?</h1>
      <p id="info-eliminar">Cargando información...</p>
      <button id="confirmar-eliminacion" style="background: red; color: white;">Sí, Eliminar</button>
      <button onclick="window.location.hash = '#users'">Cancelar</button>
    </div>
  `;
};