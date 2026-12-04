import Cabecalho from './components/Cabecalho';
import CartaoPerfil from './components/CartaoPerfil';
import Rodape from './components/Rodape';

export default function App() {
  return (
    <div>
      <Cabecalho />
      
      <main className="section">
        <div className="container">
          <h1 className="title has-text-centered">Bem-vindo à Atividade Prática</h1>
          <CartaoPerfil />
        </div>
      </main>

      <Rodape />
    </div>
  );
}