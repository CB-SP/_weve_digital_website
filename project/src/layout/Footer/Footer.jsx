import style from './Footer.module.css'
import { Link } from 'react-router-dom'
import logo from '../../../public/logo-navbar.PNG'


export default function Footer() {

    return <footer className={style.footer}>
        <div className={style.footerTop}>
            <section className={style.logoSection}>
                <a href='#' className={style.logo}>
                    <img src={logo} alt=" " />
                    <p>WEVE<span>Digital</span></p>
                </a>
                <p>Design, branding e estratégia digital para marcas que querem comunicar melhor e crescer.</p>
            </section>
            <div className={style.quickAcess}>
                <section className={style.menu}>
                    <h5>NAVEGAÇÃO</h5>
                    <ul>
                        <li>
                            <a href='' onClick={() => closeMenuBar(false)}>Início</a>
                        </li>
                        <li>
                            <a href='' onClick={() => closeMenuBar(false)}>Sobre</a>
                        </li>
                        <li>
                            <a href='' onClick={() => closeMenuBar(false)}>Serviços</a>
                        </li>
                        <li>
                            <a href='' onClick={() => closeMenuBar(false)}>Portefólio</a>
                        </li>
                        <li>
                            <a href='' onClick={() => closeMenuBar(false)}>Contacto</a>
                        </li>
                    </ul>
                </section>
                <section className={style.services}>
                    <h5>SERVIÇOS</h5>
                    <ul>
                        <li>
                            <a href='' onClick={() => closeMenuBar(false)}>Branding</a>
                        </li>
                        <li>
                            <a href='' onClick={() => closeMenuBar(false)}>Design e Conteúdo</a>
                        </li>
                        <li>
                            <a href='' onClick={() => closeMenuBar(false)}>Marketing digital</a>
                        </li>
                        <li>
                            <a href='' onClick={() => closeMenuBar(false)}>Estratégia</a>
                        </li>
                    </ul>
                </section>
                <section className={style.socialMedia}>
                    <h5>REDES SOCIAIS</h5>
                    <ul>
                        <li>
                            <a href="#" target="_blank">Instagram</a>
                        </li>
                        <li>
                            <a href="#" target="_blank">Facebook</a>
                        </li>
                        <li>
                            <a href="#" target="_blank">TikTok</a>
                        </li>
                    </ul>
                </section>
            </div>
        </div>
        <div className={style.footerBottom}>
            <p>&copy; 2026 WEVE Digital. Todos os Diereitos reservados.</p>
        </div>
    </footer>
}