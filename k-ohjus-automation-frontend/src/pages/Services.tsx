import './Services.css'
import { useTranslation } from "react-i18next";

const Services = () => {
  const { t } = useTranslation();
  return (
    <div>
      <h1>{t("services.title")}</h1>
      <p>{t("services.intro")}</p>
      <div className='services-grid'>
        <div className="service-card">
          <h2>{t("services.automationTitle")}</h2>
          <p>{t("services.automationDescription")}</p>
        </div>
        <div className="service-card">
          <h2>{t("services.plcTitle")}</h2>
          <p>{t("services.plcDescription")}</p>
        </div>
      <div className="service-card">
          <h2>{t("services.scadaTitle")}</h2>
          <p>{t("services.scadaDescription")}</p>
        </div>
      <div className="service-card">
          <h2>{t("services.fullstackTitle")}</h2>
          <p>{t("services.fullstackDescription")}</p>
        </div>  
      </div> 
    </div>
  )
}

export default Services