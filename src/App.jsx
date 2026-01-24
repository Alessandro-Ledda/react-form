import { useState } from 'react'

const titles = [
  { id: 1, title: "Strategie Marketing Digitale" },
  { id: 2, title: "Guida SEO Essenziale" },
  { id: 3, title: "Crescita Startup Agile" },
  { id: 4, title: "Design UX Moderno" },
  { id: 5, title: "Analisi Dati Pratica" },
];



function App() {

  // creazione variabile di stato per gestire la lista
  const [articles, setArticles] = useState(titles);

  // creazione nuova variabile per gestire l'array clonato
  // non si puo aggire sugli elementi stessi, react non riconosce il cambaimento
  const [newArticle, setNewArticle] = useState('');

  // funzione di gestione invio form
  const handleSubmit = (e) => {
    e.preventDefault();

    // mi creo un nuovo array aggiornato con valori predeneti più nuovo da input
    const updatedArticle = ([...articles, {
      // creazione oggetto 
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

  return (
    <div className="container">
      <div className='content-container'>
        <div className="main-title">
          <h1> BLOG TITLE</h1>
        </div>
        <div>
          {articles.map((article) => (
            <div key={article.id}>
              <h2>{article.title}</h2>
              <button onClick={() => removeArticle(article.id)}>
                Elimina
              </button>
            </div>
          ))}
        </div>



        {/* form per aggiungere nuovo task a lista precedente */}
        <form onSubmit={handleSubmit}>
          {/* onchange renderizza ad ogni modifica */}
          <input type="text"
            value={newArticle}
            onChange={(e) => setNewArticle(e.target.value)}
            placeholder='Insert New Title' />
          <input type="submit" value="insert new article"
          />
        </form>

      </div>
    </div >
  )
}

export default App
