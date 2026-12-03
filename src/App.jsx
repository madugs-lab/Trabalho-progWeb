import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'https://parseapi.back4app.com/parse/classes/Tarefa';

const HEADERS = {
  'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
  'Content-Type': 'application/json',
};

function App() {
  const [tarefas, setTarefas] = useState([]);
  const [titulo, setTitulo] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  // GET: carrega as tarefas ao abrir a página
  useEffect(() => {
    fetch(`${API_URL}?order=createdAt`, { headers: HEADERS })
      .then((r) => r.json())
      .then((dados) => {
        if (dados.results) {
          setTarefas(dados.results);
        } else {
          setErro(dados.error || 'Não foi possível carregar as tarefas.');
        }
      })
      .catch(() => setErro('Erro de conexão com o Back4App.'))
      .finally(() => setCarregando(false));
  }, []);

  // POST: salva a nova tarefa e coloca na lista
  async function adicionar(e) {
    e.preventDefault();
    const texto = titulo.trim();
    if (!texto) return;

    try {
      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({ titulo: texto }),
      });
      const dados = await resposta.json();

      if (dados.objectId) {
        setTarefas([...tarefas, { objectId: dados.objectId, titulo: texto }]);
        setTitulo('');
        setErro('');
      } else {
        setErro(dados.error || 'Não foi possível salvar a tarefa.');
      }
    } catch {
      setErro('Erro de conexão com o Back4App.');
    }
  }

  // DELETE: apaga no Back4App e tira da lista
  async function excluir(objectId) {
    try {
      const resposta = await fetch(`${API_URL}/${objectId}`, {
        method: 'DELETE',
        headers: HEADERS,
      });

      if (resposta.ok) {
        setTarefas(tarefas.filter((t) => t.objectId !== objectId));
        setErro('');
      } else {
        setErro('Não foi possível excluir a tarefa.');
      }
    } catch {
      setErro('Erro de conexão com o Back4App.');
    }
  }

  return (
    <div className="caixa">
      <h1>Lista de tarefas</h1>

      <form onSubmit={adicionar}>
        <input
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Digite uma tarefa"
        />
        <button type="submit">Adicionar</button>
      </form>

      {erro && <p className="erro">{erro}</p>}
      {carregando && <p className="aviso">Carregando...</p>}
      {!carregando && tarefas.length === 0 && !erro && (
        <p className="aviso">Nenhuma tarefa por aqui. Adicione a primeira!</p>
      )}

      <ul>
        {tarefas.map((tarefa) => (
          <li key={tarefa.objectId}>
            <span>{tarefa.titulo}</span>
            <button className="excluir" onClick={() => excluir(tarefa.objectId)}>
              Excluir
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;