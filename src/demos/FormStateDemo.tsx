import { useState, type ChangeEvent, type FormEvent } from 'react'
import './FormStateDemo.css'

type Formulario = {
  nome: string
  email: string
  cidade: string
}

const valoresIniciais: Formulario = {
  nome: '',
  email: '',
  cidade: '',
}

export function FormStateDemo() {
  const [formulario, setFormulario] = useState(valoresIniciais)

  function handleChange(evento: ChangeEvent<HTMLInputElement>) {
    const { name, value } = evento.target

    setFormulario((estadoAnterior) => ({
      ...estadoAnterior,
      [name]: value,
    }))
  }

  function handleSubmit(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
  }

  return (
    <section className="form-state-demo" aria-label="Demonstração de estado de formulário">
      <p>Edite os campos para ver o objeto atualizado:</p>
      <div className="form-state-demo-layout">
        <form className="form-state-demo-fields" onSubmit={handleSubmit}>
          <label>
            Nome
            <input name="nome" value={formulario.nome} onChange={handleChange} placeholder="Seu nome" />
          </label>
          <label>
            E-mail
            <input name="email" type="email" value={formulario.email} onChange={handleChange} placeholder="seu@email.com" />
          </label>
          <label>
            Cidade
            <input name="cidade" value={formulario.cidade} onChange={handleChange} placeholder="Sua cidade" />
          </label>
        </form>
        <pre className="form-state-demo-output" aria-live="polite">
          <code>{JSON.stringify(formulario, null, 2)}</code>
        </pre>
      </div>
    </section>
  )
}
