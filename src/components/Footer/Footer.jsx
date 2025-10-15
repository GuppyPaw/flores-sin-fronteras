import Contact from '../Contact/Contact';
import Links from '../Links/Links';
import './Footer.css'; 

const Footer = () => {
    return (
        <footer className="footer-container">
            <Links />
            <Contact />
        </footer>
    )
}
export default Footer;