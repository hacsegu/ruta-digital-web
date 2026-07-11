export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);

  // Tomar la ruta original (ej: /propuesta/algo)
  const pathname = url.pathname;

  // Mapear /propuesta/* a /assets/propuesta/*
  const newPathname = pathname.replace(/^\/propuesta/, '/assets/propuesta');

  // Si es solo /propuesta o /propuesta/, servir index.html
  let assetPath = newPathname === '/assets/propuesta' || newPathname === '/assets/propuesta/'
    ? '/assets/propuesta/index.html'
    : newPathname;

  // Crear nueva URL con la ruta mapeada
  const newUrl = new URL(assetPath, url.origin);

  // Hacer fetch al archivo estático
  const response = await context.env.ASSETS.fetch(newUrl);

  return response;
}
