
function Historial({ pedidos, cargando, error }) {
  return (
    <section className="catalogo">
      <div className="titulo-seccion">
        <div>
          <span className="etiqueta">MI CUENTA</span>
          <h2>Historial de pedidos</h2>
        </div>
      </div>

      {cargando && <p>Cargando tus pedidos...</p>}

      {error && <p>{error}</p>}

      {!cargando && !error && pedidos.length === 0 && (
        <div className="productos-vacios">
          <h3>Aún no tienes pedidos</h3>
          <p>Cuando realices una compra, aparecerá aquí.</p>
        </div>
      )}

      {!cargando && pedidos.map((pedido) => (
        <article className="tarjeta-producto" key={pedido._id}>
          <div className="informacion-producto">
            <h3>Pedido #{pedido._id.slice(-6)}</h3>

            <p>
              Fecha: {new Date(pedido.fecha).toLocaleDateString('es-DO')}
            </p>

            <p>Estado: {pedido.estado}</p>

            {pedido.items.map((item, indice) => (
              <p key={`${pedido._id}-${indice}`}>
                {item.nombre} — {item.cantidad} unidad(es)
              </p>
            ))}

            <strong>
              Total: {pedido.total.toLocaleString('es-DO', {
                style: 'currency',
                currency: 'DOP'
              })}
            </strong>
          </div>
        </article>
      ))}
    </section>
  )
}

export default Historial
