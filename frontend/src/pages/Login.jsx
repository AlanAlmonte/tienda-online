
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login({ iniciarSesion, mensaje, cargando }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const manejarEnvio = (e) => {
    e.preventDefault()
    iniciarSesion({ email, password })
  }

  return (
    <section className="panel-autenticacion">
      <h2>Iniciar sesión</h2>
      <p>Accede a tu cuenta para realizar tus compras.</p>

      {mensaje && (
        <p className="mensaje-autenticacion">{mensaje}</p>
      )}

      <form onSubmit={manejarEnvio}>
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
          required
          disabled={cargando}
        />

        <button
          type="submit"
          className="boton-principal"
          disabled={cargando}
        >
          {cargando ? 'Iniciando sesión...' : 'Entrar'}
        </button>
      </form>

      <p>
        ¿No tienes cuenta? <Link to="/registro">Regístrate aquí</Link>
      </p>
    </section>
  )
}

export default Login
