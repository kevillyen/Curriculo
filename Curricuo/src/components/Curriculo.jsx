const nome = "Kevillyen Thawanny Ap. Carvalho"
const cargo = "Pediatra"
const cidade = "Ribeirão Preto/SP"
const email = "kevillyen@gmail.com"
const idade = 17;
const skills = ["Conhecimento em saúde infantil", "Empatia e carinho", "Trabalho em equipe", "Comunicação clara"]
const experiencias = ["Atendimento em ambulatório pediátrico", "Ações em creches e escolas", "Estágio em Pediatria – Hospital Santo Expedito (desde 1894)", "Voluntariado em Ações de Saúde Infantil – Projeto/ONG (Desde 1920)"]
const linguas = ["Portugues", "English", "Espanhol", "Italiano", "Alemão"]

const Curriculo = () => {
  return (
    <div>
      <h1>Curriculo De Emprego</h1>
      <h2>{nome}</h2>
      <h2><span style={{ fontWeight: "bold" }}> Cargo:  </span> {cargo} </h2>
      <p><span style={{ fontWeight: "bold" }}> Cidade:  </span> {cidade} </p>
      <p><span style={{ fontWeight: "bold" }}> Email:  </span> {email} </p>
      <p>
        Daqui a 5 anos você terá {idade + 5}
      </p>
      <h3>Habilidades</h3>
      <ul>
        {skills.map((skill) => (
          <li>{skill}</li>
        ))}
      </ul>

      <h3>Experiência</h3>
      <ul>
        {experiencias.map((experiencia) => (
          <li>{experiencia}</li>
        ))}
      </ul>

      <h3>Linguas Fluêntes</h3>
      <ul>
        {linguas.map((lingua) => (
          <li>{lingua}</li>
        ))}
      </ul>

    </div>
  )
}

export default Curriculo