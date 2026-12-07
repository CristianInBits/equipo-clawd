// Which costume a new agent wears. Kept apart from the hooks so the tests can try it on any date, with any event and with
// any luck.
import type { Agente } from '../types'
import { EVENTO, PROFESIONES } from './clawds'
import type { Evento } from './clawds'

// The event that is on at a moment: the one chosen for this version, until the end of its last day in the computer's own
// time; after that, none, even if the mod was never updated. null, or undefined, is no event.
export const eventoEnVigor = (evento: Evento | null | undefined, ahora: number) => {
  if (!evento) return undefined
  const [anio = 0, mes = 1, dia = 1] = evento.hasta.split('-').map(Number)
  return ahora < new Date(anio, mes - 1, dia + 1).getTime() ? evento.activo : undefined
}

// The costumes in force: while an event is on, only its own; otherwise, the everyday professions. Left out, the event is this
// version's; null asks for none.
export const disfracesEnVigor = (ahora: number, evento: Evento | null | undefined = EVENTO) => {
  const activo = eventoEnVigor(evento, ahora)
  const delEvento = activo ? PROFESIONES.filter(p => p.evento === activo) : []
  return delEvento.length > 0 ? delEvento : PROFESIONES.filter(p => !p.evento)
}

// Random among the costumes in force, but no two agents working at once share one, and the last few are avoided too.
export const eligeProfesion = (lista: readonly Agente[], ahora: number, azar: () => number = Math.random, evento: Evento | null | undefined = EVENTO) => {
  const ocupadas = new Set(lista.filter(a => a.estado === 'trabajando').map(a => a.profesion))
  const recientes = new Set(lista.slice(-8).map(a => a.profesion))
  const vigentes = disfracesEnVigor(ahora, evento)
  let opciones = vigentes.filter(p => !ocupadas.has(p.id) && !recientes.has(p.id))
  if (opciones.length === 0) opciones = vigentes.filter(p => !ocupadas.has(p.id))
  if (opciones.length === 0) opciones = [...vigentes]
  // Never empty: at worst it holds every costume in force.
  return opciones[Math.floor(azar() * opciones.length)]!.id
}
