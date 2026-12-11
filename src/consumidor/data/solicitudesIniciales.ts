import type { Solicitud } from '../types/modelos';

export const solicitudesIniciales: Solicitud[] = [
  { 
    id: "1", 
    producto: "Tomate", 
    imagen: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=200&auto=format&fit=crop", 
    fecha: "02/08/2026", 
    cantidad: "10 kg", 
    comprador: "María López",
    productor: "Carlos Ramírez", 
    ubicacion: "Cundinamarca", 
    estado: "Pendiente" 
  },
  { 
    id: "2", 
    producto: "Papa criolla", 
    imagen: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=200&auto=format&fit=crop", 
    fecha: "20/08/2026", 
    cantidad: "15 kg", 
    comprador: "Juan Pérez",
    productor: "María González", 
    ubicacion: "Boyacá", 
    estado: "Cerrada" 
  }
];