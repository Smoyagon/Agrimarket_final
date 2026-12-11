
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useSolicitudes } from '../consumidor/hooks/useSolicitudes'
import {
    obtenerProductosPorProductor,
    crearProducto,
    actualizarProducto,
    eliminarProducto,
} from '../services/storage'
import type { Categoria, Unidad } from '../types'

interface ProductoAgricultor {
    id: string
    nombre: string
    descripcion: string
    categoria: string
    precio: number
    unidad: string
    cantidad: number
    imagen: string
    disponible: boolean
}

const formatoPrecio = (valor: number) =>
    valor.toLocaleString('es-CO', {
        style: 'currency',
        currency: 'COP',
        maximumFractionDigits: 0,
    })

export default function AgricultorVista() {
    const { usuario, actualizarPerfil } = useAuth()
    const { solicitudes, actualizarEstado } = useSolicitudes()
    const solicitudesDelAgricultor = solicitudes.filter(
        (solicitud) => solicitud.productor === usuario?.nombre
    )
    const solicitudesPendientes = solicitudesDelAgricultor.filter(
        (solicitud) => solicitud.estado === 'Pendiente'
    )
    const [productos, setProductos] = useState<ProductoAgricultor[]>([])
    useEffect(() => {
        if (!usuario) return

        const productosGuardados = obtenerProductosPorProductor(usuario.id)

        setProductos(productosGuardados.map((producto) => ({
            id: producto.id,
            nombre: producto.nombre,
            descripcion: producto.descripcion,
            categoria: producto.categoria,
            precio: producto.precio,
            unidad: producto.unidad,
            cantidad: producto.cantidad,
            imagen: producto.imagen || '',
            disponible: producto.disponible,
        })))
    }, [usuario])
    const [mostrarFormulario, setMostrarFormulario] = useState(false)
    const [productoEditandoId, setProductoEditandoId] = useState<string | null>(null)
    const [nombre, setNombre] = useState('')
    const [categoria, setCategoria] = useState('Verduras')
    const [descripcion, setDescripcion] = useState('')
    const [precio, setPrecio] = useState('')
    const [unidad, setUnidad] = useState('kg')
    const [cantidad, setCantidad] = useState('')
    const [imagen, setImagen] = useState('')
    const [mostrarPerfil, setMostrarPerfil] = useState(false)
    const [perfilNombre, setPerfilNombre] = useState(usuario?.nombre ?? '')
    const [perfilTelefono, setPerfilTelefono] = useState(usuario?.telefono ?? '')
    const [perfilUbicacion, setPerfilUbicacion] = useState(usuario?.ubicacion ?? '')
    const [perfilDescripcion, setPerfilDescripcion] = useState(usuario?.descripcion ?? '')
    const [mensajePerfil, setMensajePerfil] = useState('')

    function seleccionarImagen(evento: ChangeEvent<HTMLInputElement>) {
        const archivo = evento.target.files?.[0]

        if (!archivo) return

        if (!archivo.type.startsWith('image/')) {
            alert('Selecciona un archivo de imagen válido.')
            return
        }

        // Validar tamaño máximo de 5 MB
        if (archivo.size > 5 * 1024 * 1024) {
            alert('La imagen no debe superar los 5 MB.')
            return
        }

        const lector = new FileReader()

        lector.onload = () => {
            if (typeof lector.result === 'string') {
                setImagen(lector.result)
            }
        }

        lector.readAsDataURL(archivo)
    }

    const publicados = productos.length

    function cambiarDisponibilidad(id: string) {
        const producto = productos.find((p) => p.id === id)
        if (!producto) return

        const nuevaDisponibilidad = !producto.disponible

        actualizarProducto(id, {
            disponible: nuevaDisponibilidad,
        })

        setProductos((actuales) =>
            actuales.map((p) =>
                p.id === id
                    ? { ...p, disponible: nuevaDisponibilidad }
                    : p
            )
        )
    }

    function editarProducto(producto: ProductoAgricultor) {
        setProductoEditandoId(producto.id)
        setNombre(producto.nombre)
        setDescripcion(producto.descripcion)
        setCategoria(producto.categoria)
        setPrecio(String(producto.precio))
        setUnidad(producto.unidad)
        setCantidad(String(producto.cantidad))
        setImagen(producto.imagen)
        setMostrarFormulario(true)
    }

    function eliminarProductoAgricultor(id: string) {
        const confirmar = window.confirm(
            '¿Estás seguro de que deseas eliminar este producto?'
        )

        if (!confirmar) return

        const eliminado = eliminarProducto(id)

        if (eliminado) {
            setProductos((actuales) =>
                actuales.filter((producto) => producto.id !== id)
            )
        }
    }

    function publicarProducto(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault()

        if (!usuario) return

        if (!imagen) {
            alert('Debes seleccionar una fotografía del producto.')
            return
        }

        const datos = {
            nombre,
            descripcion,
            categoria: categoria as Categoria,
            precio: Number(precio),
            unidad: unidad as Unidad,
            cantidad: Number(cantidad),
            imagen: imagen || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=700&auto=format&fit=crop',
        }

        if (productoEditandoId) {
            const productoActualizado = actualizarProducto(productoEditandoId, datos)

            if (!productoActualizado) {
                alert('No fue posible actualizar el producto.')
                return
            }

            setProductos((actuales) =>
                actuales.map((producto) =>
                    producto.id === productoEditandoId
                        ? {
                            ...producto,
                            ...datos,
                            imagen: productoActualizado.imagen || '',
                        }
                        : producto
                )
            )
        } else {
            const nuevoProducto = crearProducto({
                productorId: usuario.id,
                ...datos,
                imagen: datos.imagen,
                disponible: true,
            })

            setProductos((actuales) => [
                ...actuales,
                {
                    ...nuevoProducto,
                    imagen: nuevoProducto.imagen || '',
                },
            ])
        }

        setProductoEditandoId(null)
        setNombre('')
        setDescripcion('')
        setPrecio('')
        setCantidad('')
        setImagen('')
        setCategoria('Verduras')
        setUnidad('kg')
        setMostrarFormulario(false)
    }

    const guardarPerfil = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        try {
            actualizarPerfil({
                nombre: perfilNombre,
                telefono: perfilTelefono,
                ubicacion: perfilUbicacion,
                descripcion: perfilDescripcion,
            })

            setMensajePerfil('Perfil actualizado correctamente.')
        } catch {
            setMensajePerfil('No fue posible actualizar el perfil.')
        }
    }

    return (
        <main className="min-h-screen bg-agri-crema px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-7xl">

                {/* Encabezado */}
                <section className="border-b border-agri-borde pb-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-agri-verde-claro">
                        Panel del agricultor
                    </p>
                    <h1 className="text-2xl font-bold text-agri-texto sm:text-3xl">
                        ¡Hola, {usuario?.nombre || 'Agricultor'}!
                    </h1>
                    <p className="mt-2 text-sm text-agri-texto-suave">
                        Administra tus productos y mantén actualizado tu catálogo.
                    </p>
                </section>

                {/* Indicadores */}
                <section className="my-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
                    <article className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-agri-texto-suave">
                            Productos publicados
                        </p>
                        <p className="mt-3 text-4xl font-bold text-agri-verde">
                            {publicados}
                        </p>
                        <p className="mt-1 text-xs text-agri-texto-suave">
                            Disponibles en el catálogo
                        </p>
                    </article>

                    <article className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-agri-texto-suave">
                            Solicitudes recibidas
                        </p>
                        <p className="mt-3 text-4xl font-bold text-agri-verde">{solicitudes.length}</p>
                        <p className="mt-1 text-xs text-agri-texto-suave">
                            Total de solicitudes de tus compradores
                        </p>
                    </article>

                    <article className="rounded-2xl bg-white p-6 shadow-sm">
                        <p className="text-sm text-agri-texto-suave">
                            Solicitudes pendientes
                        </p>
                        <p className="mt-3 text-4xl font-bold text-agri-verde">{solicitudesPendientes.length}</p>
                        <p className="mt-1 text-xs text-agri-texto-suave">
                            Requieren tu atención
                        </p>
                    </article>

                </section>

                {/* Solicitudes recibidas */}
                <section className="my-10">
                    <div className="mb-6">
                        <h2 className="text-xl font-bold text-agri-texto">
                            Solicitudes recibidas
                        </h2>
                        <p className="mt-1 text-sm text-agri-texto-suave">
                            Consulta y gestiona las solicitudes de los compradores.
                        </p>
                    </div>

                    {solicitudes.length === 0 ? (
                        <div className="rounded-2xl border border-agri-borde bg-white p-8 text-center">
                            <p className="font-semibold text-agri-texto">
                                Aún no tienes solicitudes
                            </p>
                            <p className="mt-2 text-sm text-agri-texto-suave">
                                Cuando un comprador solicite tus productos, aparecerá aquí.
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                            {solicitudesDelAgricultor.map((solicitud) => (
                                <article
                                    key={solicitud.id}
                                    className="rounded-2xl border border-agri-borde bg-white p-5 shadow-sm"
                                >
                                    <div className="flex items-start gap-4">
                                        <img
                                            src={solicitud.imagen}
                                            alt={solicitud.producto}
                                            className="h-20 w-20 rounded-xl object-cover"
                                        />

                                        <div className="min-w-0 flex-1">
                                            <h3 className="font-bold text-agri-texto">
                                                {solicitud.producto}
                                            </h3>
                                            <p className="mt-1 text-sm text-agri-texto-suave">
                                                Comprador: {solicitud.comprador || 'Comprador'}
                                            </p>
                                            <p className="text-sm text-agri-texto-suave">
                                                Cantidad: {solicitud.cantidad}
                                            </p>
                                            <p className="text-sm text-agri-texto-suave">
                                                Fecha: {solicitud.fecha}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-agri-borde pt-4">
                                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${solicitud.estado === 'Pendiente'
                                                ? 'bg-amber-100 text-amber-800'
                                                : solicitud.estado === 'Aceptada'
                                                    ? 'bg-green-100 text-green-800'
                                                    : solicitud.estado === 'Cerrada'
                                                        ? 'bg-gray-100 text-gray-700'
                                                        : 'bg-red-100 text-red-800'
                                            }`}>
                                            {solicitud.estado}
                                        </span>

                                        {solicitud.estado === 'Pendiente' && (
                                            <div className="flex gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        if (window.confirm('¿Confirmas que deseas aceptar esta solicitud?')) {
                                                            actualizarEstado(solicitud.id, 'Aceptada')
                                                        }
                                                    }}
                                                    className="rounded-lg bg-agri-verde px-4 py-2 text-sm font-semibold text-white"
                                                >
                                                    Aceptar
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        if (window.confirm('¿Confirmas que deseas rechazar esta solicitud?')) {
                                                            actualizarEstado(solicitud.id, 'Rechazada')
                                                        }
                                                    }}
                                                    className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700"
                                                >
                                                    Rechazar
                                                </button>
                                            </div>
                                        )}

                                        {solicitud.estado === 'Aceptada' && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (window.confirm('¿Confirmas que deseas cerrar esta solicitud?')) {
                                                        actualizarEstado(solicitud.id, 'Cerrada')
                                                    }
                                                }}
                                                className="rounded-lg border border-gray-400 px-4 py-2 text-sm font-semibold text-gray-700"
                                            >
                                                Cerrar solicitud
                                            </button>
                                        )}
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                {/* Listado de productos */}
                <section>

                    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-agri-texto">
                                Mis productos
                            </h2>
                            <p className="mt-1 text-sm text-agri-texto-suave">
                                Consulta y administra los productos de tu catálogo.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setMostrarFormulario(!mostrarFormulario)}
                            className="rounded-lg bg-agri-verde px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-800"
                        >
                            {mostrarFormulario ? 'Cancelar' : '+ Publicar producto'}
                        </button>
                    </div>

                    {/* Formulario de publicación */}
                    {mostrarFormulario && (
                        <form
                            onSubmit={publicarProducto}
                            className="mb-8 rounded-2xl border border-agri-borde bg-white p-6 shadow-sm"
                        >
                            <h3 className="mb-5 text-lg font-bold text-agri-texto">
                                {productoEditandoId ? 'Editar producto' : 'Nuevo producto'}
                            </h3>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <label className="text-sm font-medium text-agri-texto">
                                    Nombre del producto
                                    <input
                                        required
                                        value={nombre}
                                        onChange={(e) => setNombre(e.target.value)}
                                        placeholder="Ej. Aguacate Hass"
                                        className="mt-2 w-full rounded-lg border border-agri-borde p-3 font-normal outline-none focus:border-agri-verde"
                                    />
                                </label>

                                <label className="text-sm font-medium text-agri-texto sm:col-span-2">
                                    Descripción del producto
                                    <textarea
                                        value={descripcion}
                                        onChange={(evento) => setDescripcion(evento.target.value)}
                                        placeholder="Describe las características de tu producto..."
                                        rows={3}
                                        required
                                        className="mt-2 w-full rounded-lg border border-agri-borde p-3 font-normal"
                                    />
                                </label>

                                <label className="text-sm font-medium text-agri-texto">
                                    Categoría
                                    <select
                                        value={categoria}
                                        onChange={(e) => setCategoria(e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-agri-borde bg-white p-3 font-normal outline-none focus:border-agri-verde"
                                    >
                                        <option>Verduras</option>
                                        <option>Frutas</option>
                                        <option>Granos</option>
                                        <option>Lácteos</option>
                                        <option>Hierbas y aromáticas</option>
                                    </select>
                                </label>

                                <label className="text-sm font-medium text-agri-texto">
                                    Precio (COP)
                                    <input
                                        required
                                        min="1"
                                        type="number"
                                        value={precio}
                                        onChange={(e) => setPrecio(e.target.value)}
                                        placeholder="Ej. 5000"
                                        className="mt-2 w-full rounded-lg border border-agri-borde p-3 font-normal outline-none focus:border-agri-verde"
                                    />
                                </label>

                                <label className="text-sm font-medium text-agri-texto">
                                    Unidad de venta
                                    <select
                                        value={unidad}
                                        onChange={(e) => setUnidad(e.target.value)}
                                        className="mt-2 w-full rounded-lg border border-agri-borde bg-white p-3 font-normal outline-none focus:border-agri-verde"
                                    >
                                        <option value="kg">Kilogramo (kg)</option>
                                        <option value="lb">Libra (lb)</option>
                                        <option value="unidad">Unidad</option>
                                        <option value="docena">Docena</option>
                                        <option value="atado">Atado</option>
                                        <option value="canasta">Canasta</option>
                                    </select>
                                </label>

                                <label className="text-sm font-medium text-agri-texto sm:col-span-2">
                                    Cantidad disponible
                                    <input
                                        required
                                        min="1"
                                        type="number"
                                        value={cantidad}
                                        onChange={(e) => setCantidad(e.target.value)}
                                        placeholder="Ej. 25"
                                        className="mt-2 w-full rounded-lg border border-agri-borde p-3 font-normal outline-none focus:border-agri-verde"
                                    />
                                </label>

                                <label className="text-sm font-medium text-agri-texto sm:col-span-2">
                                    Fotografía del producto
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={seleccionarImagen}
                                        className="mt-2 w-full rounded-lg border border-agri-borde p-3 font-normal"
                                    />

                                    {imagen && (
                                        <img
                                            src={imagen}
                                            alt="Vista previa del producto"
                                            className="mt-3 h-40 w-40 rounded-lg object-cover"
                                        />
                                    )}
                                </label>

                            </div>

                            <div className="mt-5 flex justify-end">
                                <button
                                    type="submit"
                                    className="rounded-lg bg-agri-verde px-6 py-3 text-sm font-semibold text-white hover:bg-green-800"
                                >
                                    {productoEditandoId ? 'Guardar cambios' : 'Guardar producto'}
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Tarjetas */}
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                        {productos.map((producto) => (
                            <article
                                key={producto.id}
                                className={`overflow-hidden rounded-2xl bg-white shadow-sm ${!producto.disponible ? 'opacity-80' : ''
                                    }`}
                            >
                                <div className="relative h-52 bg-agri-verde-tenue">
                                    <img
                                        src={producto.imagen}
                                        alt={producto.nombre}
                                        className="h-full w-full object-cover"
                                    />
                                    <span
                                        className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white ${producto.disponible ? 'bg-agri-verde' : 'bg-agri-gris'
                                            }`}
                                    >
                                        {producto.disponible ? 'Disponible' : 'Desactivado'}
                                    </span>
                                </div>

                                <div className="p-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div>
                                            <p className="text-xs text-agri-verde-claro">
                                                {producto.categoria}
                                            </p>
                                            <h3 className="mt-1 text-lg font-bold text-agri-texto">
                                                {producto.nombre}
                                            </h3>
                                            <p className="mt-2 text-sm text-agri-secundario">
                                                {producto.descripcion}
                                            </p>
                                            <p className="mt-1 text-sm text-agri-texto-suave">
                                                {producto.cantidad} {producto.unidad} disponibles
                                            </p>
                                        </div>

                                        <p className="text-right text-lg font-bold text-agri-verde">
                                            {formatoPrecio(producto.precio)}
                                            <span className="block text-xs font-normal text-agri-texto-suave">
                                                / {producto.unidad}
                                            </span>
                                        </p>
                                    </div>

                                    <div className="mt-5 flex items-center justify-between border-t border-agri-borde pt-4">
                                        <div className="flex items-center gap-3 text-sm text-agri-texto-suave">
                                            <button
                                                type="button"
                                                role="switch"
                                                aria-checked={producto.disponible}
                                                aria-label={`Cambiar disponibilidad de ${producto.nombre}`}
                                                onClick={() => cambiarDisponibilidad(producto.id)}
                                                className={`relative h-6 w-11 rounded-full transition ${producto.disponible
                                                    ? 'bg-agri-verde'
                                                    : 'bg-gray-300'
                                                    }`}
                                            >
                                                <span
                                                    className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${producto.disponible ? 'left-6' : 'left-1'
                                                        }`}
                                                />
                                            </button>
                                            <span>
                                                {producto.disponible ? 'Activo' : 'Inactivo'}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => editarProducto(producto)}
                                                className="rounded-lg border border-agri-verde px-4 py-2 text-sm font-semibold text-agri-verde hover:bg-agri-verde hover:text-white"
                                            >
                                                Editar
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => eliminarProductoAgricultor(producto.id)}
                                                className="rounded-lg border border-red-600 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-600 hover:text-white"
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="mt-8 rounded-2xl border border-agri-borde bg-white p-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-bold text-agri-texto">Mi perfil</h2>
                            <p className="mt-1 text-sm text-agri-secundario">
                                Consulta y actualiza tu información personal.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setMostrarPerfil(!mostrarPerfil)}
                            className="rounded-lg bg-agri-verde px-4 py-2 text-sm font-semibold text-white"
                        >
                            {mostrarPerfil ? 'Cerrar' : 'Editar perfil'}
                        </button>
                    </div>

                    {mostrarPerfil && (
                        <form onSubmit={guardarPerfil} className="mt-6 grid gap-4 sm:grid-cols-2">
                            <label className="text-sm font-medium text-agri-texto">
                                Nombre completo
                                <input
                                    type="text"
                                    value={perfilNombre}
                                    onChange={(e) => setPerfilNombre(e.target.value)}
                                    required
                                    className="mt-2 w-full rounded-lg border border-agri-borde p-3"
                                />
                            </label>

                            <label className="text-sm font-medium text-agri-texto">
                                Correo electrónico
                                <input
                                    type="email"
                                    value={usuario?.email ?? ''}
                                    disabled
                                    className="mt-2 w-full rounded-lg border border-agri-borde bg-gray-100 p-3"
                                />
                            </label>

                            <label className="text-sm font-medium text-agri-texto">
                                Teléfono
                                <input
                                    type="tel"
                                    value={perfilTelefono}
                                    onChange={(e) => setPerfilTelefono(e.target.value)}
                                    className="mt-2 w-full rounded-lg border border-agri-borde p-3"
                                />
                            </label>

                            <label className="text-sm font-medium text-agri-texto">
                                Ubicación
                                <input
                                    type="text"
                                    value={perfilUbicacion}
                                    onChange={(e) => setPerfilUbicacion(e.target.value)}
                                    className="mt-2 w-full rounded-lg border border-agri-borde p-3"
                                />
                            </label>

                            <label className="text-sm font-medium text-agri-texto">
                                Tipo de usuario
                                <input
                                    type="text"
                                    value={usuario?.rol === 'productor' ? 'Productor' : 'Consumidor'}
                                    disabled
                                    className="mt-2 w-full rounded-lg border border-agri-borde bg-gray-100 p-3"
                                />
                            </label>

                            <label className="text-sm font-medium text-agri-texto sm:col-span-2">
                                Descripción personal
                                <textarea
                                    value={perfilDescripcion}
                                    onChange={(e) => setPerfilDescripcion(e.target.value)}
                                    placeholder="Cuéntales a los compradores sobre ti y tu actividad agrícola..."
                                    rows={3}
                                    className="mt-2 w-full rounded-lg border border-agri-borde p-3"
                                />
                            </label>

                            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
                                <button
                                    type="submit"
                                    className="rounded-lg bg-agri-verde px-5 py-2.5 font-semibold text-white"
                                >
                                    Guardar cambios
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setMostrarPerfil(false)}
                                    className="rounded-lg border border-agri-borde px-5 py-2.5 font-semibold text-agri-texto"
                                >
                                    Cancelar
                                </button>

                                {mensajePerfil && (
                                    <p className="text-sm text-agri-verde">{mensajePerfil}</p>
                                )}
                            </div>
                        </form>
                    )}
                </section>

            </div>
        </main>
    )
}
