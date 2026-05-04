export const formulario = () => {
  return ` <form action="">
        
        <!-- Campo de texto para el nombre -->
        <label for="nombre">Nombre:</label><br>
        <input type="text" id="nombre" name="nombre" ><br><br>
        
        <!-- Campo de correo electrónico -->
        <label for="email">Correo electrónico:</label><br>
        <input type="email" id="email" name="email" ><br><br>
        
        <!-- Botón de envío -->
        <input type="submit" value="Enviar">
        
    </form>`;
}