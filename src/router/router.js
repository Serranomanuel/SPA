import { routes } from "./routes.js";

const findRoute = (path) => {
  path = path.slice(1);
  // Buscamos en las rutas una conicidencia por el path
  let match = routes.find(r => r.path === path) || "#/404";
  // Retornamos la coincidencia
  return match;
}

const render = async () => {
  const path = window.location.hash || "/#";
  console.log(path);

  let ruta = findRoute(path)
  const container = document.querySelector('#app');
  // Cargamos la vista
  let html = ruta.view();
  // Agregamos la vista al DOM
  container.innerHTML = html;
  if (ruta) {
    ruta.init()
  }
}

export const initRouter = () => {
  render()
}