
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Registro({ registrarUsuario, mensaje, cargando }) {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const manejarEnvio = (e) => {
    e.preventDefault()
    registrarUsuario({ nombre, email, password })
  }

  return (
    <section className="panel-autenticacion">
      <h2>Crear una cuenta</h2>
      <p>Regístrate para comenzar a comprar.</p>

      {mensaje && (
        <p className="mensaje-autenticacion">{mensaje}</p>
      )}

      <form onSubmit={manejarEnvio}>
        <input
          type="text"
          placeholder="Nombre completo"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          required
          disabled={cargando}
        />

        <input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={cargando}
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
          disabled={cargando}
        />

        <button
          type="submit"
          className="boton-principal"
          disabled={cargando}
        >
          {cargando ? 'Creando cuenta...' : 'Registrarme'}
        </button>
      </form>

      <p>
        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
      </p>
    </section>
  )
}

export default Registro
