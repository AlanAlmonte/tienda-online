
function Carrito({
  carrito,
  cambiarCantidad,
  totalCarrito,
  confirmarCompra,
  comprando,
  mensajeCompra
}) {
  return (
    <section className="panel-carrito">
      <div className="encabezado-carrito">
        <h2>Mi carrito de compras</h2>
      </div>

      {mensajeCompra && (
        <p className="mensaje-autenticacion">
          {mensajeCompra}
        </p>
      )}

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          {carrito.map((item) => (
            <div className="item-carrito" key={item._id}>
              <img src={item.imagen} alt={item.nombre} />

              <div className="datos-carrito">
                <h3>{item.nombre}</h3>

                <p>
                  {item.precio.toLocaleString('es-DO', {
                    style: 'currency',
                    currency: 'DOP'
                  })}
                </p>

                <div className="controles-cantidad">
                  <button
                    onClick={() =>
                      cambiarCantidad(item._id, item.cantidad - 1)
                    }
                  >
                    -
                  </button>

                  <span>{item.cantidad}</span>

                  <button
                    onClick={() =>
                      cambiarCantidad(item._id, item.cantidad + 1)
                    }
                    disabled={item.cantidad >= item.stock}
                  >
                    +
                  </button>
                </div>
              </div>

              <strong>
                {(item.precio * item.cantidad).toLocaleString('es-DO', {
                  style: 'currency',
                  currency: 'DOP'
                })}
              </strong>
            </div>
          ))}

          <div className="total-carrito">
            <strong>
              Total: {totalCarrito.toLocaleString('es-DO', {
                style: 'currency',
                currency: 'DOP'
              })}
            </strong>
          </div>

          <button
            className="boton-principal"
            onClick={confirmarCompra}
            disabled={comprando}
          >
            {comprando ? 'Procesando compra...' : 'Confirmar compra'}
          </button>
        </>
      )}
    </section>
  )
}

export default Carrito
