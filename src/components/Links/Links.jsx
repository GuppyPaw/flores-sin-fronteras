import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebookF, faInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import './Links.css'; 

const Links = () => {
    return (
        <div className='footer-links'>
            <div className='footer-links-row'>
                <div className='footer-links-content'>
                    <h2>Dirreción</h2>
                    <span>Calle tal y cual #4545</span>
                    <span>Colonia nice</span>
                    <span>Estado, País</span>
                </div>
                <div className='footer-links-content'>
                    <h2>Socials</h2>
                    <a href="https://www.facebook.com/" target="_blank">
                        <FontAwesomeIcon icon={faFacebookF}/> Flores
                    </a>
                    <a href="https://www.instagram.com/" target="_blank">
                        <FontAwesomeIcon icon={faInstagram}/> @Hola
                    </a>
                    <a href="https://x.com/" target="_blank">
                        <FontAwesomeIcon icon={faXTwitter}/> @Adios
                    </a>
                </div>
            </div>
            <div className='footer-links-row'>
                <div className='footer-links-content'>
                    <h2>Contacto</h2>
                    <span>tel.: 3316572175</span>
                    <span>cel.: 3323118937</span>
                </div>
            </div>
        </div>
    )
}
export default Links;