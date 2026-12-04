export default function CartaoPerfil() {
  return (
    <div className="container my-5" style={{ maxWidth: '400px' }}>
      <div className="card">
        <div className="card-content">
          <div className="media">
            <div className="media-content">
              <p className="title is-4">Nome do Aluno(a)</p>
              <p className="subtitle is-6">@usuario_react</p>
            </div>
          </div>
          <div className="content">
            Estudante de Desenvolvimento Web aprendendo componentes e frameworks CSS.
            <div className="notification is-info light mt-3">
              Estrutura de alerta do Bulma aplicada diretamente!
            </div>
            <button className="button is-primary is-fullwidth mt-3">Acessar Perfil</button>
          </div>
        </div>
      </div>
    </div>
  );
}