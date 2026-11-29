import './References.css'

const References = () => {
  return (
    <div className='references'>
      <h1>Referenssit</h1>
      <p>Alla on esimerkkejä projekteista ja teknologioista,
         joita on hyödynnetty käytännön ohjelmisto- ja järjestelmäkehityksessä.</p>
      <div className='reference-card'>
        <h2>DevOps Dashboard</h2>
        <p>Web-pohjainen dashboard GitHub-repositorion aktiivisuuden, commit-historian ja CI/CD-prosessien seurantaan.
           Sovellus kerää ja visualisoi tietoa useista lähteistä tarjoten keskitetyn näkymän projektin tilanteeseen.</p>
        <div className='tech-list'>
          <span>React</span>
          <span>TypeScript</span>
          <span>Express</span>
          <span>PostgreSQL</span>
          <span>Docker</span>
          <span>GitHub Actions</span>
        </div>
        <a href='https://github.com/Koiraohjus/devops-dashboard'>GitHub</a>
      </div>
    </div>
    )
}

export default References