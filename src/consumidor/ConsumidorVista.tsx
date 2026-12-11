/**
 * Módulo del consumidor integrado en la app principal.
 *
 * Reúne las pantallas del módulo consumidor (catálogo, detalle, solicitud
 * enviada y mis solicitudes). La barra de navegación es la de la app
 * principal (Navbar), por eso aquí no se usa el Encabezado propio del módulo.
 *
 * - vista="catalogo"    → empieza en el catálogo (ruta /catalogo, pública)
 * - vista="solicitudes" → empieza en mis solicitudes (ruta /mis-solicitudes)
 *
 * Para enviar una solicitud se necesita sesión: si no la hay, se manda al login.
 */

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Catalogo } from './components/Catalogo'
import { DetalleProducto } from './components/DetalleProducto'
import { SolicitudEnviada } from './components/SolicitudEnviada'
import { MisSolicitudes } from './components/MisSolicitudes'
import { obtenerProductos, obtenerUsuarios } from '../services/storage'
import { useSolicitudes } from './hooks/useSolicitudes'
import type { Producto, Solicitud } from './types/modelos'
import './styles/consumidor.css'

type Pantalla = 'catalogo' | 'detalle' | 'exito' | 'solicitudes'

interface Props {
  vista: 'catalogo' | 'solicitudes'
}

export default function ConsumidorVista({ vista }: Props) {
  const { usuario } = useAuth()
  const navegar = useNavigate()
  const productosCatalogo = obtenerProductos()
  .filter((producto) => producto.disponible)
  .map((producto) => {
    const productor = obtenerUsuarios().find(
      (usuario) => usuario.id === producto.productorId
    )

    return {
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      unidad: producto.unidad,
      productor: productor?.nombre || 'Productor',
      ubicacion: productor?.ubicacion || 'No registrada',
      disponible: `${producto.cantidad} ${producto.unidad} disponibles`,
      imagen: producto.imagen || '',
      categoria: producto.categoria,
    }
  })

  const [pantalla, setPantalla] = useState<Pantalla>(vista)
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null)
  const [ultimaSolicitud, setUltimaSolicitud] = useState({
    nombre: '',
    cantidad: 0,
    unidad: '',
    productor: '',
  })
  const { solicitudes, agregarSolicitud } = useSolicitudes()

  const verProducto = (producto: Producto) => {
    setProductoSeleccionado(producto)
    setPantalla('detalle')
  }

  const enviarSolicitud = (cantidad: number) => {
    if (!productoSeleccionado) return
    if (!usuario) {
      navegar('/login')
      return
    }

    const nuevaSolicitud: Solicitud = {
      id: Date.now().toString(),
      producto: productoSeleccionado.nombre,
      imagen: productoSeleccionado.imagen,
      fecha: new Date().toLocaleDateString(),
      cantidad: `${cantidad} ${productoSeleccionado.unidad}`,
      productor: productoSeleccionado.productor,
      ubicacion: productoSeleccionado.ubicacion,  
      estado: 'Pendiente',
      comprador: usuario?.nombre || 'Comprador',
    }
    agregarSolicitud(nuevaSolicitud)

    setUltimaSolicitud({
      nombre: productoSeleccionado.nombre,
      cantidad,
      unidad: productoSeleccionado.unidad,
      productor: productoSeleccionado.productor,
    })
    setPantalla('exito')
  }

  return (
    <div className="vista-consumidor">
      {pantalla === 'catalogo' && (
        <Catalogo productos={productosCatalogo} alVerProducto={verProducto} />
      )}

      {pantalla === 'detalle' && productoSeleccionado && (
        <DetalleProducto
          producto={productoSeleccionado}
          alVolver={() => setPantalla('catalogo')}
          alSolicitar={enviarSolicitud}
        />
      )}

      {pantalla === 'exito' && (
        <SolicitudEnviada
          productoNombre={ultimaSolicitud.nombre}
          cantidad={ultimaSolicitud.cantidad}
          unidad={ultimaSolicitud.unidad}
          productor={ultimaSolicitud.productor}
          alVerSolicitudes={() => navegar('/mis-solicitudes')}
          alSeguirComprando={() => setPantalla('catalogo')}
        />
      )}

      {pantalla === 'solicitudes' && <MisSolicitudes solicitudes={solicitudes} />}
    </div>
  )
}
