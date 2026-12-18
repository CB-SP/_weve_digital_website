import style from './Differential.module.css'
import { CgLoadbarSound as Growth } from "react-icons/cg";
import { IoMdSettings as Settings } from "react-icons/io";
import { CiImageOn as Image } from "react-icons/ci";
import { FiArrowRight as Arrow } from "react-icons/fi"
import { FiArrowDown as ArroDw } from "react-icons/fi"
import { FaWhatsapp as Whatsapp } from 'react-icons/fa';

export default function Differential() {
    return (
        <section className={style.differentialSection}>
            <div className={`${style.sectionTitle} fadeIn`}>
                <hr />
                <h5> O nosso diferencial</h5>
            </div>

            <div className={`${style.descTitle} fadeIn`}>
                <h1>Não criamos apenas peças. Criamos <span>soluções de Comunicação.</span></h1>
                <p>Não fazemos apenas flyers. Construímos soluções. Acompanhamos a evolução da marca, da sua fundação à conquista de resultados.</p>
            </div>

            <div className={style.stageBox}>
                <div className={`${style.stage} fadeIn`}>
                    <div className={style.icon}>
                        <Settings />
                    </div>
                    <div className={style.stageDesc}>
                        <h6>Etapa 01</h6>
                        <h3>weve Brand</h3>
                        <p>Identidade</p>
                    </div>
                </div>
                <Arrow className={style.arrowRight} />
                <ArroDw className={style.arrowDown} />
                <div  className={`${style.stage} fadeIn`}>
                    <div className={style.icon}>
                        <Image />
                    </div>
                    <div className={style.stageDesc}>
                        <h6>Etapa 02</h6>
                        <h3>weve Content</h3>
                        <p>Comunicação</p>
                    </div>
                </div>
                <Arrow className={style.arrowRight} />
                <ArroDw className={style.arrowDown} />
                <div  className={`${style.stage} fadeIn`}>
                    <div className={style.icon}>
                        <Growth />
                    </div>
                    <div className={style.stageDesc}>
                        <h6>Etapa 03</h6>
                        <h3>weve Growth</h3>
                        <p>Crescimento</p>
                    </div>
                </div>
            </div>

            <div  className={`${style.buildSection}`}>
                <div  className={`${style.sectionTitle} fadeIn`}>
                    <hr />
                    <h5> Vamos criar juntos</h5>
                </div>
                <div className={style.ctaArea}>
                    <div  className={`${style.descTitle} fadeIn`}>
                        <h1>Faça a sua marca ganhar vida.</h1>
                        <p>Tem uma ideia ou um negócio que precisa de crescer? Vamos construir juntos uma solução de comunicação para a sua marca.</p>
                    </div>
                    <div  className={`${style.buttons} fadeIn`}>
                        <button><a href="#Contacts">Pedir Orçamento <Arrow/></a></button>
                        <button><a href=""><Whatsapp/> Falar pelo WhatsApp</a></button>
                    </div>
                </div>
            </div>
        </section>
    )
}