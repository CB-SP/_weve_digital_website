import style from './Hero.module.css'
import Button from './../../components/Button'
import { FiArrowRight } from "react-icons/fi"
import Logo from '../../../public/logo-hero.PNG'

export default function Hero() {
    return (
        <section id='Hero' className={`${style.heroSection}`} >

            <div className={style.mainSection}>
                <div className={`${style.sloganArea} fadeIn`}>
                    <div className={style.sectionTitle}>
                        <hr />
                        <h5> WEVE DIGITAL - ANGOLA</h5>
                    </div>
                    <h1>Ideias que ganham forma, <span>marcas que ganham voz.</span></h1>
                    <p>
                        Criamos identidades, conteúdos e estratégias digitais para marcas que querem ocupar o seu espaço com clareza
                    </p>
                    <div className={style.btnActions}>
                        <Button text={<a href='#Contacts'>Fale connosco</a>} className={style.btn} ></Button>
                        <div className={style.seeProjectsBtn}>
                            <a href="#Projects">Ver projectos</a>
                            <FiArrowRight className={style.arrow} />
                        </div>
                    </div>
                </div>
                <div className={`${style.logoIlustration} fadeIn`}>
                    <div className={style.ilustration}>
                        <div>
                            <img src={Logo} className={style.logo} alt=" " />
                        </div>
                        <h1>WEVE</h1>
                    </div>
                    <div className={style.pilars}>
                        <p>
                            <h2>•</h2> <h4>Marca</h4>
                        </p>
                        <p>
                            <h2>•</h2> <h4>Conteúdo</h4>
                        </p>
                        <p>
                            <h2>•</h2> <h4>Crescimnento</h4>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}