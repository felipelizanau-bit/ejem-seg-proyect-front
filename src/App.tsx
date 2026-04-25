import { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'https://ejem-seg-proyect-production.up.railway.app'

interface Proyecto {
  id: number
  nombre: string
  lider: string
  planta: string
  pilar: string
  estado: string
}

const PLANTAS = ['P1', 'P2', 'P3', 'P4', 'P5']
const PILARES = ['MA', 'CA/MA', 'ME', 'SSO', 'QA']
const ESTADOS = ['Pendiente', 'En Proceso', 'Completado']

function App() {
  const [proyectos, setProyectos] = useState<Proyecto[]>([])
  const [form, setForm] = useState({ nombre: '', lider: '', planta: 'P1', pilar: 'MA', estado: 'Pendiente' })
  const [loading, setLoading] = useState(false)

const cargarProyectos = async () => {
    try {
      const res = await axios.get(`${API}/proyectos`)
      setProyectos(Array.isArray(res.data) ? res.data : [])
    } catch (error) {
      console.error('Error cargando proyectos:', error)
      setProyectos([])
    }
  }

  useEffect(() => { cargarProyectos() }, [])

  const crearProyecto = async () => {
    if (!form.nombre || !form.lider) return
    setLoading(true)
    await axios.post(`${API}/proyectos`, form)
    setForm({ nombre: '', lider: '', planta: 'P1', pilar: 'MA', estado: 'Pendiente' })
    await cargarProyectos()
    setLoading(false)
  }

  const eliminarProyecto = async (id: number) => {
    await axios.delete(`${API}/proyectos/${id}`)
    await cargarProyectos()
  }

  const colorEstado: Record<string, string> = {
    'Pendiente': '#f59e0b',
    'En Proceso': '#3b82f6',
    'Completado': '#10b981'
  }

  return (
    <div style={{ maxWidth: '800px', margin: '40px auto', fontFamily: 'Arial, sans-serif', padding: '0 16px' }}>
      <h1 style={{ color: '#1e293b' }}>Sistema de Gestión de Proyectos</h1>

      <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '20px', marginBottom: '32px' }}>
        <h2 style={{ marginTop: 0, color: '#334155' }}>Nuevo Proyecto</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <input placeholder="Nombre del proyecto" value={form.nombre}
            onChange={e => setForm({ ...form, nombre: e.target.value })}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <input placeholder="Líder" value={form.lider}
            onChange={e => setForm({ ...form, lider: e.target.value })}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
          <select value={form.planta} onChange={e => setForm({ ...form, planta: e.target.value })}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
            {PLANTAS.map(p => <option key={p}>{p}</option>)}
          </select>
          <select value={form.pilar} onChange={e => setForm({ ...form, pilar: e.target.value })}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
            {PILARES.map(p => <option key={p}>{p}</option>)}
          </select>
          <select value={form.estado} onChange={e => setForm({ ...form, estado: e.target.value })}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}>
            {ESTADOS.map(e => <option key={e}>{e}</option>)}
          </select>
          <button onClick={crearProyecto} disabled={loading}
            style={{ padding: '8px', background: '#1e40af', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
            {loading ? 'Guardando...' : 'Agregar Proyecto'}
          </button>
        </div>
      </div>

      {proyectos.length === 0 ? (
        <p style={{ color: '#94a3b8' }}>No hay proyectos registrados aún.</p>
      ) : (
        proyectos.map(p => (
          <div key={p.id} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '16px', marginBottom: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <strong style={{ fontSize: '16px', color: '#1e293b' }}>{p.nombre}</strong>
              <div style={{ color: '#64748b', fontSize: '14px', marginTop: '4px' }}>
                👤 {p.lider} &nbsp;|&nbsp; 🏭 {p.planta} &nbsp;|&nbsp; 🔧 {p.pilar}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ background: colorEstado[p.estado], color: 'white', padding: '4px 10px', borderRadius: '12px', fontSize: '13px' }}>
                {p.estado}
              </span>
              <button onClick={() => eliminarProyecto(p.id)}
                style={{ background: '#ef4444', color: 'white', border: 'none', borderRadius: '6px', padding: '6px 12px', cursor: 'pointer' }}>
                Eliminar
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default App