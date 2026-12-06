
import { useEffect, useState } from 'react'
import {
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate
} from 'react-router-dom'

import api from './services/api'
import Inicio from './pages/Inicio'
import Login from './pages/Login'
import Registro from './pages/Registro'
import DetalleProducto from './pages/DetalleProducto'
import Carrito from './pages/Carrito'
import Historial from './pages/Historial'
import Admin from './pages/Admin'
import './App.css'

function obtenerUsuarioGuardado() {
  try {
    return JSON.parse(localStorage.getItem('usuario')) || null
  } catch {
    return null
  }
}

function obtenerCarrito(usuario) {
  if (!usuario || usuario.rol !== 'cliente') return []

  try {
    const clave = `carrito_${usuario.id}`
    return JSON.parse(localStorage.getItem(clave)) || []
  } catch {
    return []
  }
}

function IconoCarrito({ cantidad }) {
  return (
    <Link
      to="/carrito"
      className="enlace-carrito"
      aria-label={`Ver carrito, ${cantidad} productos`}
      title="Ver carrito"
    >
      <svg
        viewBox="0 0 24 24"
        width="25"
        height="25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="9" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>

      {cantidad > 0 && (
        <span className="contador-carrito">
          {cantidad > 99 ? '99+' : cantidad}
        </span>
      )}
    </Link>
  )
}

function App() {
  const navigate = useNavigate()
  const location = useLocation()

  const [usuario, setUsuario] = useState(obtenerUsuarioGuardado)

  const [token, setToken] = useState(
    () => localStorage.getItem('token') || ''
  )

  const [productos, setProductos] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todas')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const [carrito, setCarrito] = useState(() => {
    return obtenerCarrito(obtenerUsuarioGuardado())
  })

  const [mensajeAuth, setMensajeAuth] = useState('')
  const [cargandoAuth, setCargandoAuth] = useState(false)

  const [pedidos, setPedidos] = useState([])
  const [cargandoPedidos, setCargandoPedidos] = useState(false)
  const [errorPedidos, setErrorPedidos] = useState('')

  const [comprando, setComprando] = useState(false)
  const [mensajeCompra, setMensajeCompra] = useState('')

  const esPaginaAutenticacion =
    location.pathname === '/login' ||
    location.pathname === '/registro'

  const esCliente = Boolean(token && usuario?.rol === 'cliente')
  const esAdmin = Boolean(token && usuario?.rol === 'admin')

  // cargar productos
  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const respuesta = await api.get('/productos')
        setProductos(respuesta.data)
      } catch (error) {
        console.error('Error al cargar productos:', error)
        setError('No se pudieron cargar los productos.')
      } finally {
        setCargando(false)
      }
    }

    obtenerProductos()
  }, [])

  // guardar el carrito correspondiente al cliente
  useEffect(() => {
    if (!esCliente || !usuario?.id) return

    localStorage.setItem(
      `carrito_${usuario.id}`,
      JSON.stringify(carrito)
    )
  }, [carrito, usuario, esCliente])

  // cargar pedidos según el tipo de usuario
  useEffect(() => {
    const obtenerPedidos = async () => {
      if (!token || !usuario) {
        setPedidos([])
        return
      }

      const necesitaPedidos =
        (location.pathname === '/historial' && usuario.rol === 'cliente') ||
        (location.pathname === '/admin' && usuario.rol === 'admin')

      if (!necesitaPedidos) return

      setCargandoPedidos(true)
      setErrorPedidos('')

      try {
        const ruta = usuario.rol === 'admin'
          ? '/pedidos'
          : '/pedidos/mis-pedidos'

        const respuesta = await api.get(ruta, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        setPedidos(respuesta.data)
      } catch (error) {
        console.error('Error al cargar pedidos:', error)

        setErrorPedidos(
          error.response?.data?.mensaje ||
          'No se pudieron cargar los pedidos.'
        )
      } finally {
        setCargandoPedidos(false)
      }
    }

    obtenerPedidos()
  }, [token, usuario, location.pathname])

  // registrar usuario
  const registrarUsuario = async (datos) => {
    if (cargandoAuth) return

    setCargandoAuth(true)
    setMensajeAuth('')

    try {
      const respuesta = await api.post('/auth/registro', datos)

      setMensajeAuth(
        respuesta.data.mensaje || 'Registro exitoso'
      )

      navigate('/login')
    } catch (error) {
      setMensajeAuth(
        error.response?.data?.mensaje ||
        'No se pudo completar el registro.'
      )
    } finally {
      setCargandoAuth(false)
    }
  }

  // iniciar sesion
  const iniciarSesion = async (datos) => {
    if (cargandoAuth) return

    setCargandoAuth(true)
    setMensajeAuth('')

    try {
      const respuesta = await api.post('/auth/login', datos)
      const datosUsuario = respuesta.data
      const nuevoUsuario = datosUsuario.usuario

      localStorage.setItem('token', datosUsuario.token)
      localStorage.setItem('usuario', JSON.stringify(nuevoUsuario))

      setToken(datosUsuario.token)
      setUsuario(nuevoUsuario)
      setCarrito(obtenerCarrito(nuevoUsuario))
      setPedidos([])
      setMensajeAuth('')

      navigate('/')
    } catch (error) {
      setMensajeAuth(
        error.response?.data?.mensaje ||
        'Correo o contraseña incorrectos.'
      )
    } finally {
      setCargandoAuth(false)
    }
  }

  // cerrar sesion
  const cerrarSesion = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')

    setToken('')
    setUsuario(null)
    setCarrito([])
    setPedidos([])
    setMensajeAuth('')
    setMensajeCompra('')

    navigate('/')
  }

  // agregar al carrito
  const agregarAlCarrito = (producto) => {
    if (!token) {
      window.alert(
        'Para agregar productos al carrito, primero debes iniciar sesión o registrarte.'
      )
      return
    }

    if (!esCliente) {
      window.alert(
        'Esta función está disponible únicamente para cuentas de cliente.'
      )
      return
    }

    if (producto.stock <= 0) return

    setMensajeCompra('')

    setCarrito((actual) => {
      const existe = actual.find(
        (item) => item._id === producto._id
      )

      if (existe) {
        if (existe.cantidad >= producto.stock) return actual

        return actual.map((item) =>
          item._id === producto._id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      }

      return [...actual, { ...producto, cantidad: 1 }]
    })
  }

  // cambiar cantidad del carrito
  const cambiarCantidad = (id, cantidad) => {
    if (!esCliente) return

    const producto = productos.find(
      (item) => item._id === id
    )

    if (cantidad <= 0) {
      setCarrito((actual) =>
        actual.filter((item) => item._id !== id)
      )
      return
    }

    if (producto && cantidad > producto.stock) return

    setMensajeCompra('')

    setCarrito((actual) =>
      actual.map((item) =>
        item._id === id ? { ...item, cantidad } : item
      )
    )
  }

  // confirmar compra
  const confirmarCompra = async () => {
    if (!esCliente || carrito.length === 0 || comprando) return

    const confirmar = window.confirm(
      '¿Deseas confirmar tu compra?'
    )

    if (!confirmar) return

    setComprando(true)
    setMensajeCompra('')

    try {
      const items = carrito.map((item) => ({
        producto: item._id,
        cantidad: item.cantidad
      }))

      const respuesta = await api.post(
        '/pedidos',
        { items },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setCarrito([])
      setMensajeCompra(
        respuesta.data.mensaje || '¡Tu compra se realizó correctamente!'
      )

      const productosActualizados = await api.get('/productos')
      setProductos(productosActualizados.data)
    } catch (error) {
      console.error('Error al confirmar la compra:', error)

      setMensajeCompra(
        error.response?.data?.mensaje ||
        'No se pudo completar la compra. Inténtalo nuevamente.'
      )

      try {
        const productosActualizados = await api.get('/productos')
        setProductos(productosActualizados.data)

        setCarrito((actual) =>
          actual.map((item) => {
            const actualizado = productosActualizados.data.find(
              (producto) => producto._id === item._id
            )

            return actualizado
              ? { ...actualizado, cantidad: item.cantidad }
              : item
          })
        )
      } catch (errorActualizacion) {
        console.error(
          'No se pudo actualizar el catálogo:',
          errorActualizacion
        )
      }
    } finally {
      setComprando(false)
    }
  }

  // filtrar productos
  const productosFiltrados = productos.filter((producto) => {
    const coincideNombre = producto.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase())

    const coincideCategoria =
      categoriaSeleccionada === 'Todas' ||
      producto.categoria === categoriaSeleccionada

    return coincideNombre && coincideCategoria
  })

  const cantidadCarrito = carrito.reduce(
    (total, item) => total + item.cantidad,
    0
  )

  const totalCarrito = carrito.reduce(
    (total, item) => total + item.precio * item.cantidad,
    0
  )

  // crear producto desde administracion
  const crearProducto = async (datos) => {
    try {
      const respuesta = await api.post('/productos', datos, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setProductos((actual) => [
        ...actual,
        respuesta.data.producto
      ])
    } catch (error) {
      throw new Error(
        error.response?.data?.error ||
        error.response?.data?.mensaje ||
        'No se pudo crear el producto.'
      )
    }
  }

  // editar producto desde administracion
  const editarProducto = async (id, datos) => {
    try {
      const respuesta = await api.put(`/productos/${id}`, datos, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setProductos((actual) =>
        actual.map((producto) =>
          producto._id === id
            ? respuesta.data.producto
            : producto
        )
      )

      setCarrito((actual) =>
        actual.map((item) =>
          item._id === id
            ? { ...respuesta.data.producto, cantidad: item.cantidad }
            : item
        )
      )
    } catch (error) {
      throw new Error(
        error.response?.data?.error ||
        error.response?.data?.mensaje ||
        'No se pudo actualizar el producto.'
      )
    }
  }

  // eliminar producto desde administracion
  const eliminarProducto = async (id) => {
    const confirmar = window.confirm(
      '¿Deseas eliminar este producto?'
    )

    if (!confirmar) return

    try {
      await api.delete(`/productos/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      setProductos((actual) =>
        actual.filter((producto) => producto._id !== id)
      )

      setCarrito((actual) =>
        actual.filter((item) => item._id !== id)
      )
    } catch (error) {
      alert(
        error.response?.data?.mensaje ||
        'No se pudo eliminar el producto.'
      )
    }
  }

  // actualizar estado de un pedido
  const actualizarEstado = async (id, estado) => {
    try {
      await api.put(
        `/pedidos/${id}/estado`,
        { estado },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setPedidos((actual) =>
        actual.map((pedido) =>
          pedido._id === id
            ? { ...pedido, estado }
            : pedido
        )
      )
    } catch (error) {
      alert(
        error.response?.data?.mensaje ||
        'No se pudo actualizar el pedido.'
      )
    }
  }

  return (
    <div className="tienda">
      {!esPaginaAutenticacion && (
        <header className="encabezado">
          <Link to="/" className="logo">
            Tienda<span>Online</span>
          </Link>

          <nav className="navegacion">
            <Link to="/">Inicio</Link>
            <Link to="/#productos">Productos</Link>
            <Link to="/#categorias">Categorías</Link>
          </nav>

          <div className="acciones">
            {esCliente && (
              <>
                <Link to="/historial">Mis pedidos</Link>
                <IconoCarrito cantidad={cantidadCarrito} />
              </>
            )}

            {esAdmin && (
              <Link to="/admin">Administración</Link>
            )}

            {usuario ? (
              <button
                className="boton-secundario"
                onClick={cerrarSesion}
              >
                Cerrar sesión
              </button>
            ) : (
              <>
                <Link to="/login" className="boton-secundario">
                  Iniciar sesión
                </Link>

                <Link to="/registro" className="boton-secundario">
                  Registrarse
                </Link>
              </>
            )}
          </div>
        </header>
      )}

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Inicio
                usuario={usuario}
                productos={productos}
                productosFiltrados={productosFiltrados}
                busqueda={busqueda}
                setBusqueda={setBusqueda}
                cargando={cargando}
                error={error}
                categoriaSeleccionada={categoriaSeleccionada}
                setCategoriaSeleccionada={setCategoriaSeleccionada}
                agregarAlCarrito={agregarAlCarrito}
              />
            }
          />
          <Route
          path="/producto/:id"
          element={
            <DetalleProducto
              productos={productos}
              cargando={cargando}
              agregarAlCarrito={agregarAlCarrito}
            />
          }
        />
          <Route
            path="/login"
            element={
              <Login
                iniciarSesion={iniciarSesion}
                mensaje={mensajeAuth}
                cargando={cargandoAuth}
              />
            }
          />

          <Route
            path="/registro"
            element={
              <Registro
                registrarUsuario={registrarUsuario}
                mensaje={mensajeAuth}
                cargando={cargandoAuth}
              />
            }
          />

          <Route
            path="/carrito"
            element={
              esCliente ? (
                <Carrito
                  carrito={carrito}
                  cambiarCantidad={cambiarCantidad}
                  totalCarrito={totalCarrito}
                  confirmarCompra={confirmarCompra}
                  comprando={comprando}
                  mensajeCompra={mensajeCompra}
                />
              ) : (
                <Navigate
                  to={esAdmin ? '/admin' : '/login'}
                  replace
                />
              )
            }
          />

          <Route
            path="/historial"
            element={
              esCliente ? (
                <Historial
                  pedidos={pedidos}
                  cargando={cargandoPedidos}
                  error={errorPedidos}
                />
              ) : (
                <Navigate
                  to={esAdmin ? '/admin' : '/login'}
                  replace
                />
              )
            }
          />

          <Route
            path="/admin"
            element={
              esAdmin ? (
                <Admin
                  productos={productos}
                  pedidos={pedidos}
                  actualizarEstado={actualizarEstado}
                  eliminarProducto={eliminarProducto}
                  crearProducto={crearProducto}
                  editarProducto={editarProducto}
                />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>

      {!esPaginaAutenticacion && (
        <footer className="pie">
          <p>© 2026 Tienda Online. Todos los derechos reservados.</p>
        </footer>
      )}
    </div>
  )
}

export default App
