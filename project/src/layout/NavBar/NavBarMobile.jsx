import style from './Navbar.module.css'
import Button from '../../components/Button'
import { FiMenu, FiX } from "react-icons/fi";
import { useState } from "react";
import logo from '../../../public/logo-navbar.PNG'


export default function NavbarMobile( ) {
    const [isMenuOpened, setIsMenuOpened] = useState(false)

    return (
        <>
            <a href='#' className={style.logo}>
                <img src={logo} alt=" " />
                <p>WEVE<span>Digital</span></p>
            </a>
            <div className={style.menuBar} onClick={() => setIsMenuOpened(!isMenuOpened)}>
                {isMenuOpened ? <FiX className={style.openMenu} /> : <FiMenu className={style.openMenu} />}
            </div>
            {isMenuOpened &&
                <nav className={style.navBarMobile}>
                    <ul>
                        <li>
                            <a href='#Hero' onClick={() => setIsMenuOpened(!isMenuOpened)}>Início</a>
                        </li>
                        <li>
                            <a href='#About' onClick={() => setIsMenuOpened(!isMenuOpened)}>Sobre</a >
                        </li>
                        <li>
                            <a href='#Services' onClick={() => setIsMenuOpened(!isMenuOpened)}>Serviços</a >
                        </li>
                        <li>
                            <a href='#Projects' onClick={() => setIsMenuOpened(!isMenuOpened)}>Portefólio</a >
                        </li>
                        <li>
                            <a href='#Contacts' onClick={() => setIsMenuOpened(!isMenuOpened)}>Contacto</a>
                        </li>

                         <button className={style.btn} ><a href="#Contacts">Pedir Orçamento</a> </button>
                    </ul>
                </nav>
            }

        </>
    )
}