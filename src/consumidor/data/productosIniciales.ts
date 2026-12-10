import type { Producto } from '../types/modelos';

export const productosIniciales: Producto[] = [
  { 
    id: 1, 
    nombre: "Tomate chonto", 
    precio: 3500, 
    unidad: "kg", 
    productor: "José Rodríguez", 
    ubicacion: "Cundinamarca", 
    disponible: "20 kg disponibles", 
    imagen: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=400&auto=format&fit=crop", 
    categoria: "Verduras" 
  },
  { 
    id: 2, 
    nombre: "Zanahoria", 
    precio: 2800, 
    unidad: "kg", 
    productor: "Ana Martínez", 
    ubicacion: "Boyacá", 
    disponible: "15 kg disponibles", 
    imagen: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=400&auto=format&fit=crop", 
    categoria: "Hortalizas" 
  },
  { 
    id: 3, 
    nombre: "Lechuga", 
    precio: 2000, 
    unidad: "unidad", 
    productor: "Laura Gómez", 
    ubicacion: "Antioquia", 
    disponible: "30 unidades", 
    imagen: "https://images.pexels.com/photos/1352199/pexels-photo-1352199.jpeg?auto=compress&cs=tinysrgb&w=400",
    categoria: "Verduras" 
  },
  { 
    id: 4, 
    nombre: "Papa", 
    precio: 2500, 
    unidad: "kg", 
    productor: "Pedro Carvajal", 
    ubicacion: "Nariño", 
    disponible: "50 kg disponibles", 
    imagen: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?q=80&w=400&auto=format&fit=crop", 
    categoria: "Tubérculos" 
  }
];