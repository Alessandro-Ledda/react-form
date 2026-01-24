import { useEffect, useState } from 'react'

const titles = [
  { id: 1, title: "Strategie Marketing Digitale" },
  { id: 2, title: "Guida SEO Essenziale" },
  { id: 3, title: "Crescita Startup Agile" },
  { id: 4, title: "Design UX Moderno" },
  { id: 5, title: "Analisi Dati Pratica" },
  { id: 6, title: "Sviluppo Piattaforme IA" },
];



function App() {

  // creazione variabile di stato per gestire la lista
  const [articles, setArticles] = useState(titles);

  // creazione nuova variabile per gestire l'array clonato
  // non si puo aggire sugli elementi stessi, react non riconosce il cambaimento(push)
  const [newArticle, setNewArticle] = useState('');

  // creazione nuova var di stato per controllo array filtarto
  const [filteredArticles, setFilteredArticles] = useState(articles);

  // creazione nuova variabile di stato per controllo su bar search
  const [search, setSearch] = useState('');

  // funzione di gestione invio form
  const handleSubmit = (e) => {
    e.preventDefault();

    // mi creo un nuovo array aggiornato con valori predeneti più nuovo da input
    const updatedArticle = ([...articles, {
      // oggetto con id preso in esame 
      id: Date.now(),
      title: newArticle
    }]);

    // cambio il valore di var stato tasks con nuovo array appena creato
    setArticles(updatedArticle)

    // ripuliamo il value dell'input
    setNewArticle('');
  }

  // funzione per gestire l'eliminazione di un article
  const removeArticle = (id) => {
    const updatedArticles = articles.filter((article) => {
      return article.id !== id
    });
    setArticles(updatedArticles);
  }

  useEffect(() => {
    // creazione nuovo array filtrato in base al search utente
    const newFilteredarticles = articles.filter((article) => {
      return article.title.toLowerCase().includes(search.toLowerCase())
    })

    // passare il nuovo array appena creato al set corrispettivo per l'updata
    setFilteredArticles(newFilteredarticles);

  }, [search, articles])

  return (
    <div className="container">
      <div className='content-container'>
        <div className="main-title">
          <h1> BLOG TITLE</h1>
        </div>
        <div>
          <input type="text"
            className='form-control'
            placeholder='cerca i tuoi articoli'
            value={search}
            onChange={e => { setSearch(e.target.value) }}
          />
          <div className='wrap-item'>
            {filteredArticles.map((article) => (
              <div
                className='item'
                key={article.id}>
                <h2>{article.title}</h2>
                <button onClick={() => removeArticle(article.id)}>
                  Elimina
                </button>
              </div>
            ))}
          </div>

        </div>



        {/* form per aggiungere nuovo task a lista precedente */}
        <form onSubmit={handleSubmit}>
          {/* onchange renderizza ad ogni modifica */}
          <input type="text"
            className='input-one-control'
            value={newArticle}
            onChange={(e) => setNewArticle(e.target.value)}
            placeholder='Insert New Title' />
          <input type="submit" value="insert new article"
            className='input-two-control'
          />
        </form>

      </div>
    </div >
  )
}

export default App
