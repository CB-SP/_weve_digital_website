import style from './About.module.css'
import logo from '../../../public/logo-hero.PNG'


export default function About() {

    return (
        <section className={`${style.aboutSection} fadeIn`} id='About'>
            <div className={style.logoIlustration}>
                <p>WEVE / DIGITAL</p>
                <div className={style.blueShape}></div>
                <div className={style.purpleShape}></div>

                <div className={style.logo}>
                    <img src={logo} alt="weve digital logo" />
                </div>
            </div>
            <div className={style.aboutContent}>
                <div className={`${style.sectionTitle} fadeIn`}>
                    <hr />
                    <h5> Quem Somos</h5>
                </div>
                <h1 className='fadeIn'>Pensamos antes de criar. Criamos para fazer avançar.</h1>

                <p className='fadeIn'>A WEVE Digital é uma empresa especializada em Design, Branding e Marketing Digital, dedicada a ajudar marcas, empreendedores e empresas a construírem uma presença profissional, consistente e estratégica no digital.</p>

                <p className='fadeIn'>Combinamos criatividade, design e estratégia para comunicar melhor, fortalecer a marca e conectar com o público</p>

                <div className={`${style.missionArea} fadeIn`}>
                    <h5>A nossa missão</h5>
                    <p>Ajudar negócios a transformar ideias em marcas profissionais e relevantes, através de soluções de design, branding e marketing digital alinhadas aos seus objetivos</p>
                </div>
            </div>
        </section>
    )
}