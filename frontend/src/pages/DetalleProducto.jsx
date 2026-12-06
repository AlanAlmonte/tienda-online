
import { Link, useParams } from 'react-router-dom'

function DetalleProducto({
  productos,
  cargando,
  agregarAlCarrito
}) {
  const { id } = useParams()

  const producto = productos.find((item) => item._id === id)

  if (cargando) {
    return (
      <section className="panel-carrito">
        <p>Cargando producto...</p>
      </section>
    )
  }

  if (!producto) {
    return (
      <section className="productos-vacios">
        <h2>Producto no encontrado</h2>
        <p>El producto que buscas no está disponible.</p>
        <Link to="/" className="boton-principal">
          Volver a la tienda
        </Link>
      </section>
    )
  }

  return (
    <section className="detalle-pagina">
      <Link to="/" className="volver-tienda">
        ← Volver a la tienda
      </Link>

      <article className="detalle-contenido">
        <div className="detalle-imagen">
          <img src={producto.imagen} alt={producto.nombre} />
        </div>

        <div className="detalle-informacion">
          <span className="categoria-producto">
            {producto.categoria}
          </span>

          <h1>{producto.nombre}</h1>

          <p className="detalle-descripcion">
            {producto.descripcion}
          </p>

          <strong className="detalle-precio">
            {producto.precio.toLocaleString('es-DO', {
              style: 'currency',
              currency: 'DOP'
            })}
          </strong>

          <p className="detalle-stock">
            Disponibilidad: {producto.stock > 0
              ? `${producto.stock} unidades`
              : 'Agotado'}
          </p>

          <button
            className="boton-principal"
            onClick={() => agregarAlCarrito(producto)}
            disabled={producto.stock === 0}
          >
            {producto.stock === 0
              ? 'Producto agotado'
              : 'Agregar al carrito'}
          </button>
        </div>
      </article>
    </section>
  )
}

export default DetalleProducto
