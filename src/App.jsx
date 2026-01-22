import { useState } from 'react'

const titles = [
  "Strategie Marketing Digitale",
  "Guida SEO Essenziale",
  "Crescita Startup Agile",
  "Design UX Moderno",
  "Analisi Dati Pratica"
];



function App() {

  // creazione variabile di stato per gestire la lista
  const [article, setArticle] = useState(titles)

  // creazione nuova variabile per gestire l'array clonato
  // non si puo aggire sugli elementi stessi, react non riconosce il cambaimento
  const [newArticle, setNewArticle] = useState(0)

  return (
    <div className="container">
      <div className='content-container'>
        <div className="main-title">
          <h1> BLOG TITLE</h1>
        </div>
        {titles}
        <div className="form">
          <input type="text" placeholder='Insert New Title' />
        </div>

      </div>
    </div>
  )
}

export default App
