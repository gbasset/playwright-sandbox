import { useState } from 'react'
import './App.css'

type Plan = 'free' | 'pro' | 'team'
type View = 'landing' | 'login' | 'dashboard'

interface Task {
  id: number
  title: string
  done: boolean
}

const PLANS = [
  {
    id: 'free' as Plan,
    name: 'Gratuit',
    price: '0 €',
    features: ['5 tâches', '1 utilisateur', 'Support email'],
  },
  {
    id: 'pro' as Plan,
    name: 'Pro',
    price: '9 €',
    features: ['Tâches illimitées', '3 utilisateurs', 'Export CSV'],
    popular: true,
  },
  {
    id: 'team' as Plan,
    name: 'Team',
    price: '29 €',
    features: ['Tout Pro', '10 utilisateurs', 'API access'],
  },
]

function App() {
  const [view, setView] = useState<View>('landing')
  const [email, setEmail] = useState('')
  const [plan, setPlan] = useState<Plan>('free')
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Configurer mon compte', done: true },
    { id: 2, title: 'Inviter mon équipe', done: false },
    { id: 3, title: 'Créer ma première tâche', done: false },
  ])
  const [newTask, setNewTask] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) setView('dashboard')
  }

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }

  const addTask = (e: React.FormEvent) => {
    e.preventDefault()
    const title = newTask.trim()
    if (!title) return
    setTasks((prev) => [...prev, { id: Date.now(), title, done: false }])
    setNewTask('')
  }

  const maxTasks = plan === 'free' ? 5 : Infinity
  const canAddTask = tasks.length < maxTasks
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.trim().toLowerCase()),
  )

  const search = searchQuery.trim().toLowerCase()
  const matchesSearch = (text: string) =>
    !search || text.toLowerCase().includes(search)

  const visibleFeatures = [
    { icon: '✓', title: 'Tâches', text: 'Créez, cochez et suivez vos tâches en un clic.' },
    { icon: '⚡', title: 'Rapide', text: 'Interface légère, prête en local en quelques secondes.' },
    { icon: '💰', title: 'Plans flexibles', text: 'Gratuit, Pro ou Team — choisissez ce qui vous convient.' },
  ].filter((f) => matchesSearch(f.title) || matchesSearch(f.text))

  const visiblePlans = PLANS.filter(
    (p) =>
      matchesSearch(p.name) ||
      p.features.some((f) => matchesSearch(f)),
  )

  const searchInput = (
    <div className="search-box">
      <label htmlFor="search">Rechercher</label>
      <input
        id="search"
        type="search"
        placeholder="Rechercher..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </div>
  )

  if (view === 'dashboard') {
    return (
      <div className="app">
        <header className="header header--dashboard">
          <div className="logo">TaskFlow</div>
          <div className="header__search">{searchInput}</div>
          <div className="header__right">
            <span className="badge">{plan.toUpperCase()}</span>
            <span className="user-email">{email}</span>
            <button className="btn btn--ghost" onClick={() => setView('landing')}>
              Déconnexion
            </button>
          </div>
        </header>

        <main className="dashboard">
          <h1>Tableau de bord</h1>
          <p className="subtitle">
            Plan {plan} — {tasks.filter((t) => t.done).length}/{tasks.length} tâches terminées
          </p>

          <form className="task-form" onSubmit={addTask}>
            <input
              type="text"
              placeholder="Nouvelle tâche..."
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              disabled={!canAddTask}
            />
            <button type="submit" className="btn btn--primary" disabled={!canAddTask}>
              Ajouter
            </button>
          </form>

          {!canAddTask && (
            <p className="limit-msg">
              Limite de 5 tâches atteinte. Passez au plan Pro !
            </p>
          )}

          {searchQuery.trim() && filteredTasks.length === 0 && (
            <p className="search-empty">Aucune tâche ne correspond à votre recherche.</p>
          )}

          <ul className="task-list">
            {filteredTasks.map((task) => (
              <li key={task.id} className={task.done ? 'task task--done' : 'task'}>
                <label>
                  <input
                    type="checkbox"
                    checked={task.done}
                    onChange={() => toggleTask(task.id)}
                  />
                  {task.title}
                </label>
              </li>
            ))}
          </ul>
        </main>
      </div>
    )
  }

  if (view === 'login') {
    return (
      <div className="app">
        <header className="header">
          <div className="logo" onClick={() => setView('landing')}>
            TaskFlow
          </div>
        </header>

        <main className="login">
          <div className="login__card">
            <h1>Connexion</h1>
            <p>Plan sélectionné : <strong>{plan}</strong></p>
            <form onSubmit={handleLogin}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="vous@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn--primary btn--full">
                Se connecter
              </button>
            </form>
            <button className="btn btn--ghost btn--full" onClick={() => setView('landing')}>
              Retour
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="app">
      <header className="header">
        <div className="logo">TaskFlow</div>
        <nav>
          <a href="#features">Fonctionnalités</a>
          <a href="#pricing">Tarifs</a>
          <button className="btn btn--primary" onClick={() => setView('login')}>
            Se connecter
          </button>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>Gérez vos tâches simplement</h1>
          <p>
            TaskFlow est un mini SaaS de gestion de tâches. Idéal pour tester
            localement avec Playwright ou manuellement.
          </p>
          <button
            className="btn btn--primary btn--large"
            onClick={() => setView('login')}
          >
            Commencer gratuitement
          </button>
          <div className="hero-search">{searchInput}</div>
        </section>

        <section id="features" className="features">
          <h2>Fonctionnalités</h2>
          {search && visibleFeatures.length === 0 && (
            <p className="search-empty">Aucun résultat pour « {searchQuery} ».</p>
          )}
          <div className="features__grid">
            {visibleFeatures.map((f) => (
              <div key={f.title} className="feature-card">
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="pricing">
          <h2>Tarifs</h2>
          {search && visiblePlans.length === 0 && (
            <p className="search-empty">Aucun plan ne correspond à votre recherche.</p>
          )}
          <div className="pricing__grid">
            {visiblePlans.map((p) => (
              <div
                key={p.id}
                className={p.popular ? 'price-card price-card--popular' : 'price-card'}
              >
                {p.popular && <span className="popular-badge">Populaire</span>}
                <h3>{p.name}</h3>
                <p className="price">{p.price}<span>/mois</span></p>
                <ul>
                  {p.features.map((f) => (
                    <li key={f}>✓ {f}</li>
                  ))}
                </ul>
                <button
                  className="btn btn--primary btn--full"
                  onClick={() => {
                    setPlan(p.id)
                    setView('login')
                  }}
                >
                  Choisir {p.name}
                </button>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>TaskFlow — Mini SaaS pour tests locaux</p>
      </footer>
    </div>
  )
}

export default App
