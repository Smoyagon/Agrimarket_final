const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// 1. La función mensajera (Igual a la de la profe)
async function solicitar<T>(ruta: string, opciones: RequestInit = {}): Promise<T> {
  try {
    const respuesta = await fetch(`${API_URL}${ruta}`, {
      headers: { 'Content-Type': 'application/json' },
      ...opciones,
    });
    
    if (!respuesta.ok) throw new Error('Error en la petición');
    return await respuesta.json() as T;
  } catch (error) {
    console.error("Error de red:", error);
    throw error;
  }
}

// 2. Los métodos para tu proyecto (Adaptado de la profe)
export const productosApi = {
  listar: () => solicitar<any[]>('/productos'),
  obtener: (id: string) => solicitar<any>(`/productos/${id}`),
  // Los métodos de crear/editar son más para tu compañero agricultor
};