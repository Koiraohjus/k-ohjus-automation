import './References.css'
import { useTranslation } from "react-i18next";

const References = () => {
  const { t } = useTranslation();
  return (
    <div className='references'>
      <h1>{t("projects.title")}</h1>
      <p>{t("projects.intro")}</p>
      <div className='reference-card'>
        <h2>{t("projects.devopsTitle")}</h2>
        <p>{t("projects.devopsDescription")}</p>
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