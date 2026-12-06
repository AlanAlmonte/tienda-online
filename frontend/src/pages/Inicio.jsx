
import { Link } from 'react-router-dom'

function Inicio({
  usuario,
  productos,
  productosFiltrados,
  busqueda,
  setBusqueda,
  cargando,
  error,
  categoriaSeleccionada,
  setCategoriaSeleccionada,
  agregarAlCarrito
}) {
  const categorias = [
    'Todas',
    ...new Set(productos.map((producto) => producto.categoria))
  ]

  const iconosCategoria = {
    Todas: '🛍️',
    Tecnologia: '💻',
    Accesorios: '⌨️',
    Audio: '🎧'
  }

  const seleccionarCategoria = (categoria) => {
    setCategoriaSeleccionada(categoria)

    document.getElementById('productos')?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <>
      <section className="bienvenida" id="inicio">
        <div className="bienvenida-texto">
          {usuario?.nombre && (
            <span className="saludo-bienvenida">
              ¡Bienvenido, {usuario.nombre}!
            </span>
          )}

          {!usuario?.nombre && (
            <span className="etiqueta">
              TU TIENDA DE CONFIANZA
            </span>
          )}

          <h1>Todo lo que necesitas, en un solo lugar.</h1>

          <p>
            Encuentra tecnología, accesorios y productos para tu día a día
            con una experiencia de compra sencilla y segura.
          </p>

          <a href="#productos" className="boton-principal">
            Explorar productos
          </a>
        </div>

        <div className="bienvenida-imagen">
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900"
            alt="Productos tecnológicos"
          />
        </div>
      </section>

      <section className="catalogo" id="productos">
        <div className="titulo-seccion">
          <div>
            <span className="etiqueta">NUESTRO CATÁLOGO</span>
            <h2>Productos destacados</h2>
          </div>

          <input
            type="search"
            placeholder="Buscar productos..."
            className="buscador"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>

        {cargando && <p>Cargando productos...</p>}
        {error && <p>{error}</p>}

        {!cargando && !error && productosFiltrados.length === 0 && (
          <div className="productos-vacios">
            <h3>No encontramos productos</h3>
            <p>Prueba con otro nombre o categoría.</p>
          </div>
        )}

        <div className="filtros-categorias">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              className={
                categoriaSeleccionada === categoria ? 'filtro-activo' : ''
              }
              onClick={() => setCategoriaSeleccionada(categoria)}
            >
              {categoria}
            </button>
          ))}
        </div>

        <div className="lista-productos">
          {productosFiltrados.map((producto) => (
            <article className="tarjeta-producto" key={producto._id}>
              <img src={producto.imagen} alt={producto.nombre} />

              <div className="informacion-producto">
                <span className="categoria-producto">
                  {producto.categoria}
                </span>

                <h3>{producto.nombre}</h3>
                <p>{producto.descripcion}</p>

                <div className="detalle-producto">
                  <strong>
                    {producto.precio.toLocaleString('es-DO', {
                      style: 'currency',
                      currency: 'DOP'
                    })}
                  </strong>
                  <span>Stock: {producto.stock}</span>
                </div>

                <Link
                  to={`/producto/${producto._id}`}
                  className="boton-secundario boton-detalles"
                >
                  Ver detalles
                </Link>

                <button
                  className="boton-agregar"
                  onClick={() => agregarAlCarrito(producto)}
                  disabled={producto.stock === 0}
                >
                  {producto.stock === 0
                    ? 'Agotado'
                    : 'Agregar al carrito'}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="categorias" id="categorias">
        <span className="etiqueta">ENCUENTRA LO QUE BUSCAS</span>
        <h2>Compra por categoría</h2>
        <p>Explora nuestros productos según lo que necesitas.</p>

        <div className="lista-categorias">
          {categorias.map((categoria) => (
            <button
              key={categoria}
              className={`tarjeta-categoria ${
                categoriaSeleccionada === categoria ? 'categoria-activa' : ''
              }`}
              onClick={() => seleccionarCategoria(categoria)}
            >
              <span className="icono-categoria">
                {iconosCategoria[categoria] || '📦'}
              </span>

              <strong>
                {categoria === 'Todas' ? 'Todos los productos' : categoria}
              </strong>

              <span className="texto-categoria">
                {categoria === 'Todas'
                  ? `${productos.length} productos disponibles`
                  : `${productos.filter((producto) => producto.categoria === categoria).length} productos`}
              </span>
            </button>
          ))}
        </div>
      </section>
    </>
  )
}

export default Inicio
