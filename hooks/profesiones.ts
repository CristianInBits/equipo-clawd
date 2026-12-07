// Which costume a new agent wears. Kept apart from the hooks so the tests can try it on any date and with any luck.
import type { Agente } from '../types'
import { PROFESIONES } from './clawds'

// In its season, how often a free seasonal costume is chosen for a new agent: about one agent in six, so it is seen
// among the forty-odd costumes of the year.
export const PROBABILIDAD_TEMPORADA = 1 / 6

// Whether a moment falls within a season, given as two days of the year, month-day ('12-01' to '12-31'), both included,
// in the computer's own time. A season that ends before it starts ('12-20' to '01-06') goes across the new year.
export const enTemporada = (temporada: readonly [string, string], ahora: number) => {
  const fecha = new Date(ahora)
  const hoy = `${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`
  const [desde, hasta] = temporada
  return desde <= hasta ? hoy >= desde && hoy <= hasta : hoy >= desde || hoy <= hasta
}

// Random, but no two agents working at once share a costume, and the last few are avoided too. A seasonal costume only
// comes in its season, and then, while it is free, for about one agent in six.
export const eligeProfesion = (lista: readonly Agente[], ahora: number, azar: () => number = Math.random) => {
  const ocupadas = new Set(lista.filter(a => a.estado === 'trabajando').map(a => a.profesion))
  const recientes = new Set(lista.slice(-8).map(a => a.profesion))
  const vigentes = PROFESIONES.filter(p => !p.temporada || enTemporada(p.temporada, ahora))
  let opciones = vigentes.filter(p => !ocupadas.has(p.id) && !recientes.has(p.id))
  if (opciones.length === 0) opciones = vigentes.filter(p => !ocupadas.has(p.id))
  if (opciones.length === 0) opciones = [...vigentes]
  const deTemporada = opciones.filter(p => p.temporada)
  const delAno = opciones.filter(p => !p.temporada)
  const grupo = deTemporada.length > 0 && (delAno.length === 0 || azar() < PROBABILIDAD_TEMPORADA) ? deTemporada : delAno
  // Never empty: at worst it holds every costume in force.
  return grupo[Math.floor(azar() * grupo.length)]!.id
}
