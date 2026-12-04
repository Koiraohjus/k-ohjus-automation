import './Footer.css'
import { useTranslation } from "react-i18next"

const Footer = () => {
    const { t } = useTranslation()
    return(
        <div className="footer">
            <div className="company">
                <h3>K-Ohjus Automation</h3>
                <p>Espoo</p>
            </div>
            <div className="contact">
                <h3>{t("footer.contact")}</h3>
                <a href="https://github.com/Koiraohjus" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href=""></a>
            </div>
        </div>
    )
}

export default Footer