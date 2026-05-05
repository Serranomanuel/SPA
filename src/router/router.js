import { routes } from "./routes";


const extractRouteParams = (routePath, path) => {
  const routeSegments = routePath.split('/');
  const pathSegments = path.split('/');
  const params = {}
  // Validamos que tengan el mismo tamaño, caso contrario se descarta
  if (routeSegments.length !== pathSegments.length) {
    return null;
  }
  for (let i = 0; i < routeSegments.length; i++) {
    const routeSegment = routeSegments[i];
    const pathSegment = pathSegments[i];
    // Validamos si el segmento de la ruta es dinamico 
    if (routeSegment.startsWith(':')) {
      // Le quitamos el primer caracter
      const paramKey = routeSegment.substring(1);
      params[paramKey] = pathSegment;
    } else if (routeSegment !== pathSegment) {
      return null;
    }
  }
  return params
}

const findRoute = (path) => {

  for (const route of routes) {
    const params = extractRouteParams(route.path, path)
    if (params != null) {
      return { route, params }
    }
  }

  let route = routes.find(r => r.path === path);
  // Retornamos la coincidencia
  return {
    route,
    params: {}
  };
}

const render = () => {
  const path = window.location.hash || "/#";

  let { route, params } = findRoute(path);

  const container = document.querySelector('#app');
  // Cargamos la vista
  let html = route.view();
  // Agregamos la vista al DOM
  container.innerHTML = html;
  if (route) {
    route.init(params)
  }
}

export const initRouter = () => {
  render()
}