
import { useState } from 'react'

const formularioInicial = {
  nombre: '',
  descripcion: '',
  precio: '',
  categoria: '',
  stock: '',
  imagen: ''
}

function Admin({
  productos,
  pedidos,
  actualizarEstado,
  eliminarProducto,
  crearProducto,
  editarProducto
}) {
  const [formulario, setFormulario] = useState(formularioInicial)
  const [productoEditando, setProductoEditando] = useState(null)
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')

  const manejarCambio = (e) => {
    const { name, value } = e.target

    setFormulario((actual) => ({
      ...actual,
      [name]: value
    }))
  }

  const cancelarEdicion = () => {
    setFormulario(formularioInicial)
    setProductoEditando(null)
    setMensaje('')
  }

  const prepararEdicion = (producto) => {
    setProductoEditando(producto._id)

    setFormulario({
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: producto.precio,
      categoria: producto.categoria,
      stock: producto.stock,
      imagen: producto.imagen
    })

    setMensaje('')

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const manejarEnvio = async (e) => {
    e.preventDefault()

    if (guardando) return

    setGuardando(true)
    setMensaje('')

    const datos = {
      nombre: formulario.nombre.trim(),
      descripcion: formulario.descripcion.trim(),
      precio: Number(formulario.precio),
      categoria: formulario.categoria.trim(),
      stock: Number(formulario.stock),
      imagen: formulario.imagen.trim()
    }

    try {
      if (productoEditando) {
        await editarProducto(productoEditando, datos)
        setMensaje('Producto actualizado correctamente.')
      } else {
        await crearProducto(datos)
        setMensaje('Producto creado correctamente.')
      }

      setFormulario(formularioInicial)
      setProductoEditando(null)
    } catch (error) {
      setMensaje(error.message || 'No se pudo guardar el producto.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <section className="catalogo">
      <div className="titulo-seccion">
        <div>
          <span className="etiqueta">GESTIÓN DE LA TIENDA</span>
          <h2>Panel de administración</h2>
        </div>
      </div>

      <section className="panel-carrito">
        <h2>
          {productoEditando ? 'Editar producto' : 'Agregar producto'}
        </h2>

        {mensaje && (
          <p className="mensaje-autenticacion">{mensaje}</p>
        )}

        <form onSubmit={manejarEnvio}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre del producto"
            value={formulario.nombre}
            onChange={manejarCambio}
            required
            maxLength={100}
          />

          <textarea
            name="descripcion"
            placeholder="Descripción del producto"
            value={formulario.descripcion}
            onChange={manejarCambio}
            required
            rows={4}
          />

          <input
            type="number"
            name="precio"
            placeholder="Precio"
            value={formulario.precio}
            onChange={manejarCambio}
            min="0.01"
            step="0.01"
            required
          />

          <input
            type="text"
            name="categoria"
            placeholder="Categoría"
            value={formulario.categoria}
            onChange={manejarCambio}
            required
          />

          <input
            type="number"
            name="stock"
            placeholder="Cantidad disponible"
            value={formulario.stock}
            onChange={manejarCambio}
            min="0"
            step="1"
            required
          />

          <input
            type="url"
            name="imagen"
            placeholder="URL de la imagen"
            value={formulario.imagen}
            onChange={manejarCambio}
            required
          />

          <button
            type="submit"
            className="boton-principal"
            disabled={guardando}
          >
            {guardando
              ? 'Guardando...'
              : productoEditando
                ? 'Guardar cambios'
                : 'Agregar producto'}
          </button>

          {productoEditando && (
            <button
              type="button"
              className="boton-secundario"
              onClick={cancelarEdicion}
              disabled={guardando}
            >
              Cancelar edición
            </button>
          )}
        </form>
      </section>

      <section>
        <h2>Productos registrados</h2>

        {productos.length === 0 ? (
          <p>No hay productos registrados.</p>
        ) : (
          <div className="lista-productos">
            {productos.map((producto) => (
              <article className="tarjeta-producto" key={producto._id}>
                <img src={producto.imagen} alt={producto.nombre} />

                <div className="informacion-producto">
                  <h3>{producto.nombre}</h3>

                  <p>{producto.descripcion}</p>
                  <p>Categoría: {producto.categoria}</p>

                  <p>
                    Precio: RD$ {producto.precio.toLocaleString('es-DO')}
                  </p>

                  <p>Stock: {producto.stock}</p>

                  <button
                    className="boton-principal"
                    onClick={() => prepararEdicion(producto)}
                  >
                    Editar producto
                  </button>

                  <button
                    className="boton-agregar"
                    onClick={() => eliminarProducto(producto._id)}
                  >
                    Eliminar producto
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2>Pedidos</h2>

        {pedidos.length === 0 ? (
          <p>No hay pedidos registrados.</p>
        ) : (
          pedidos.map((pedido) => (
            <article className="tarjeta-producto" key={pedido._id}>
              <div className="informacion-producto">
                <h3>Pedido #{pedido._id.slice(-6)}</h3>

                <p>
                  Cliente: {pedido.usuario?.nombre || 'Cliente'}
                </p>

                <p>
                  Correo: {pedido.usuario?.email || 'No disponible'}
                </p>

                <p>
                  Total: {pedido.total.toLocaleString('es-DO', {
                    style: 'currency',
                    currency: 'DOP'
                  })}
                </p>

                <div className="control-estado">
                  <label
                    className="etiqueta-estado"
                    htmlFor={`estado-${pedido._id}`}
                  >
                    Estado del pedido:
                  </label>

                  <select
                    className="select-estado"
                    id={`estado-${pedido._id}`}
                    value={pedido.estado}
                    onChange={(e) =>
                      actualizarEstado(pedido._id, e.target.value)
                    }
                  >
                    <option value="pendiente">Pendiente</option>
                    <option value="enviado">Enviado</option>
                    <option value="entregado">Entregado</option>
                  </select>
                </div>
              </div>
            </article>
          ))
        )}
      </section>
    </section>
  )
}

export default Admin
