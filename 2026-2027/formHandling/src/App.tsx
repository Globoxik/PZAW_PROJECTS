import { useState, type ChangeEvent, type FormEvent } from 'react'

interface CharacterData {
  name: string
  race: string
  characterClass: string
  description: string
  level: number
  isPublic: boolean
}

function CharacterForm() {
  const [formData, setFormData] = useState({
    name: '',
    race: '',
    characterClass: '',
    description: '',
  })
  const [isPublic, setIsPublic] = useState(false)
  const [level, setLevel] = useState(1)
  const [characters, setCharacters] = useState<CharacterData[]>([])

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = event.target
    setFormData(previous => ({ ...previous, [name]: value }))
  }

  function validateForm() {
    const errors: Partial<Record<keyof CharacterData, string>> = {}

    if (formData.name.trim().length < 3) {
      errors.name = 'Nazwa musi mieć minimum 3 znaki'
    } else if (formData.name.trim().length > 20) {
      errors.name = 'Nazwa musi mieć poniżej 20 znaków'
    }
    if (!formData.race) {
      errors.race = 'Rasa musi być wybrana'
    }
    if (!formData.characterClass) {
      errors.characterClass = 'Klasa musi być wybrana'
    }
    if (formData.description.trim().length > 200) {
      errors.description = 'Opis musi mieć poniżej 200 znaków'
    }
    if (level < 1 || level > 100) {
      errors.level = 'Poziom może być tylko od 1 do 100'
    }

    return errors
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const errors = validateForm()
    if (Object.keys(errors).length > 0) {
      console.error('Formularz ma błędy!', errors)
      return
    }

    setCharacters(previous => [
      ...previous,
      {
        name: formData.name,
        race: formData.race,
        characterClass: formData.characterClass,
        description: formData.description,
        level,
        isPublic,
      },
    ])
  }

  return (
    <main className="container py-4">
      <form className="card mb-4" onSubmit={handleSubmit}>
        <div className="card-body">
          <h1 className="card-title h3 mb-4">Szczegóły postaci</h1>

          <div className="mb-3">
            <label className="form-label" htmlFor="name">Nazwa:</label>
            <input className="form-control" type="text" name="name" id="name" value={formData.name} onChange={handleChange} />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="race">Rasa:</label>
            <select className="form-select" id="race" name="race" value={formData.race} onChange={handleChange}>
              <option value="">Wybierz rasę</option>
              <option value="Wojownik">Wojownik</option>
              <option value="Mag">Mag</option>
              <option value="Łucznik">Łucznik</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="characterClass">Klasa:</label>
            <select className="form-select" id="characterClass" name="characterClass" value={formData.characterClass} onChange={handleChange}>
              <option value="">Wybierz klasę</option>
              <option value="Człowiek">Człowiek</option>
              <option value="Elf">Elf</option>
              <option value="Krasnolud">Krasnolud</option>
              <option value="Ork">Ork</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="level">Poziom:</label>
            <input className="form-control" type="number" name="level" id="level" value={level} min={1} max={100} onChange={event => setLevel(Number(event.target.value))} />
          </div>

          <div className="mb-3">
            <label className="form-label" htmlFor="description">Opis:</label>
            <textarea className="form-control" name="description" id="description" value={formData.description} onChange={handleChange} />
          </div>

          <div className="form-check mb-3">
            <input className="form-check-input" type="checkbox" name="isPublic" id="isPublic" checked={isPublic} onChange={event => setIsPublic(event.target.checked)} />
            <label className="form-check-label" htmlFor="isPublic">Postać publiczna</label>
          </div>

          <button className="btn btn-primary" type="submit">Wyślij</button>
        </div>
      </form>

      <CardList characters={characters} />
    </main>
  )
}

function CharacterCard({ name, race, characterClass, description, level, isPublic }: CharacterData) {
  return (
    <article className="card h-100">
      <div className="card-body">
        <h2 className="card-title h5">{name}</h2>
        <p className="card-text"><strong>Rasa:</strong> {race}</p>
        <p className="card-text"><strong>Klasa:</strong> {characterClass}</p>
        <p className="card-text"><strong>Poziom:</strong> {level}</p>
        <p className="card-text"><strong>Opis:</strong> {description || 'Brak opisu'}</p>
        <p className="card-text"><strong>Publiczna:</strong> {isPublic ? 'Tak' : 'Nie'}</p>
      </div>
    </article>
  )
}

function CardList({ characters }: { characters: CharacterData[] }) {
  if (characters.length === 0) {
    return null
  }

  return (
    <section aria-label="Utworzone postacie">
      <div className="row g-3">
        {characters.map((character, index) => (
          <div className="col-sm-6 col-lg-4" key={`${character.name}-${index}`}>
            <CharacterCard {...character} />
          </div>
        ))}
      </div>
    </section>
  )
}

function App() {
  return <CharacterForm />
}

export default App
