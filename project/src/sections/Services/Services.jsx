import style from './Services.module.css'
import { FiCheck } from 'react-icons/fi'
import { CgLoadbarSound as Growth } from "react-icons/cg";
import { IoMdSettings as Settings } from "react-icons/io";
import { CiImageOn as Image } from "react-icons/ci";




export default function Services() {

    return (
        <section className={style.servicesSection} id='Services'>
            <div className={`${style.sectionTitle} fadeIn`}>
                <hr />
                <h5> O que fazemos</h5>
            </div>

            <h1 className='fadeIn'>Soluções para cada etapa da sua marca.</h1>
            <p className='fadeIn'>Três áreas especializadas, uma visão integrada para construir marcas mais fortes.</p>

            <div className={style.servicesBox}>
                <div className={`${style.service} fadeIn`}>
                    <div className={style.icon}>
                        <Settings></Settings>
                    </div>
                    <div className={style.serviceName}>
                        <h5>WEVE BRAND</h5>
                        <h2>Construímos marcas</h2>
                    </div>
                    <div className={style.serviceDescription}>
                        <div>
                            <p>Transformamos ideias em identidades sólidas, consistentes e memoráveis.</p>
                            <h4>01</h4>
                        </div>
                        <ul>
                            <li><FiCheck className={style.checkIcon} />Naming e logotipo</li>
                            <li><FiCheck className={style.checkIcon} />Manual da marca</li>
                            <li><FiCheck className={style.checkIcon} />Packaging</li>
                            <li><FiCheck className={style.checkIcon} />dentidade visual e branding</li>
                            <li><FiCheck className={style.checkIcon} />Materiais corporativos</li>
                        </ul>
                    </div>
                </div>
                <div className={`${style.service} fadeIn`}>
                    <div className={style.icon}>
                        <Image></Image>
                    </div>
                    <div className={style.serviceName}>
                        <h5>WEVE CONTENT</h5>
                        <h2>Damos vida às marcas</h2>
                    </div>
                    <div className={style.serviceDescription}>
                        <div>
                            <p>Criamos conteúdos visuais que comunicam, envolvem e aproximam a sua marca.</p>
                            <h4>02</h4>
                        </div>
                        <ul>
                            <li><FiCheck className={style.checkIcon} />Design para redes sociais</li>
                            <li><FiCheck className={style.checkIcon} />Fotografia e vídeo</li>
                            <li><FiCheck className={style.checkIcon} />Catálogos e campanhas</li>
                            <li><FiCheck className={style.checkIcon} />Posts, stories e reels</li>
                            <li><FiCheck className={style.checkIcon} />Motion graphics</li>
                        </ul>
                    </div>
                </div>
                <div className={`${style.service} fadeIn`}>
                    <div className={style.icon}>
                        <Growth></Growth>
                    </div>
                    <div className={style.serviceName}>
                        <h5>WEVE GROWTH</h5>
                        <h2>Fazemos marcas crescerem.</h2>
                    </div>
                    <div className={style.serviceDescription}>
                        <div>
                            <p>Desenhamos estratégias digitais orientadas para posicionamento e resultados</p>
                            <h4>03</h4>
                        </div>
                        <ul>
                            <li><FiCheck className={style.checkIcon} />Estratégia digital</li>
                            <li><FiCheck className={style.checkIcon} />Campanhas e tráfego pago</li>
                            <li><FiCheck className={style.checkIcon} />Análise de desempenho</li>
                            <li><FiCheck className={style.checkIcon} />Gestão de redes sociais</li>
                            <li><FiCheck className={style.checkIcon} />Copywriting</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}