import { useEffect, useState } from 'react'
import {
  Alert,
  Box,
  Button,
  Container,
  Grid,
  TextField,
  Typography,
} from '@mui/material'
import EsqueletoTarjeta from './componentes/EsqueletoTarjeta.jsx'
import TarjetaUsuario from './componentes/TarjetaUsuario.jsx'

function App() {
  const [usuarios, setUsuarios] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    async function cargar() {
      try {
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/users')
        if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`)
        const datos = await respuesta.json()
        setUsuarios(datos)
      } catch (err) {
        setError(err.message)
      } finally {
        setCargando(false)
      }
    }

    cargar()
  }, [intento])

  const usuariosFiltrados = usuarios.filter((user) =>
    user.name.toLowerCase().includes(busqueda.toLowerCase())
  )

  return (
    <Container sx={{ py: 4 }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2,
          mb: 3,
        }}
      >
        <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
          Directorio de usuarios
        </Typography>
        <TextField
          label="Buscar por nombre"
          size="small"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </Box>

      {error && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => {
                setCargando(true)
                setError(null)
                setIntento((actual) => actual + 1)
              }}
            >
              Reintentar
            </Button>
          }
        >
          No se pudieron cargar los usuarios: {error}
        </Alert>
      )}

      {cargando ? (
        <EsqueletoTarjeta cantidad={6} />
      ) : !error && usuariosFiltrados.length === 0 ? (
        <Alert severity="info">
          Ningún usuario coincide con "{busqueda}"
        </Alert>
      ) : (
        <Grid container spacing={2}>
          {usuariosFiltrados.map((user) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={user.id}>
              <TarjetaUsuario usuario={user} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  )
}

export default App
