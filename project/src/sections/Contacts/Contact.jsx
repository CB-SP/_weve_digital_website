import style from './Contact.module.css'
import InputBox from '../../components/InputBox'
import Label from '../../components/Label'
import Select from '../../components/Select'
import TextArea from '../../components/TextArea'

import { MdOutlineEmail as Email } from "react-icons/md";
import { FaPhoneAlt as Phone } from "react-icons/fa";
import { CiLocationOn as Location } from "react-icons/ci";
import { FaTiktok as TikTok } from "react-icons/fa";
import { FaFacebookF as Facebook } from "react-icons/fa";
import { FaInstagram as Instagram } from "react-icons/fa";
import { FiArrowRight as Arrow } from "react-icons/fi"


export default function Contact() {

    return (
        <section className={style.contactSection} id='Contacts'>
            <div className={style.contactBox}>
                <div  className={`${style.sectionTitle} fadeIn`}>
                    <hr />
                    <h5> Contactos</h5>
                </div>
                <div className={style.descTitle}>
                    <h1 className='fadeIn'>Tem um projeto em mente? Vamos conversar.</h1>
                    <p className='fadeIn'>Conte-nos um pouco sobre a sua ideia. Estamos prontos para ouvir, pensar e construir consigo.</p>
                </div>
                <div className={style.weveContacts}>
                    <div className={style.weveInfo}>
                        <div  className={`${style.info} fadeIn`}>
                            <div className={style.icon}>
                                <Email />
                            </div>
                            <div className={style.name}>
                                <h6>Email</h6>
                                <h5>[email institucional]</h5>
                            </div>
                        </div>
                        <div  className={`${style.info} fadeIn`}>
                            <div className={style.icon}>
                                <Phone />
                            </div>
                            <div className={style.name}>
                                <h6>Telefone/WhatsApp</h6>
                                <h5>[número de contacto]</h5>
                            </div>
                        </div>
                        <div  className={`${style.info} fadeIn`}>
                            <div className={style.icon}>
                                <Location />
                            </div>
                            <div className={style.name}>
                                <h6>Localização</h6>
                                <h5><address>Lubango</address></h5>
                            </div>
                        </div>
                    </div>
                    <p className='fadeIn'>SIGA A WEVE DIGITAL</p>
                    <div  className={`${style.weveSocialMedia} fadeIn`}>
                        <div className={style.socialMedia}>
                            <a href=""><Instagram /></a>
                        </div>
                        <div className={style.socialMedia}>
                            <a href=""><Facebook /></a>
                        </div>
                        <div className={style.socialMedia}>
                            <a href=""><TikTok /></a>
                        </div>
                    </div>
                </div>
            </div>
            <div className={style.formBox}>
                <form action="" className={style.form}>
                    <div className={`${style.formHeader} fadeIn`}>
                        <h2>Pedido de Orçamento</h2>
                        <p>Respondemos assim que possível.</p>
                    </div>
                    <div className={style.box1}>
                        <InputBox type="text" id="name" text="Nome*" placeholder="Seu nome" />
                        <InputBox type="email" id="email" text="Email*" placeholder="seu@email.com" />
                        <InputBox type="text" id="telefone" text="Telefone" placeholder="+244..." />
                        <div className={style.inputBox}>
                            <Label text="Serviço pretendido*" id="serviço" />
                            <Select id="serviço" />
                        </div>
                    </div>
                    <div className={style.box2}>
                        <Label id="projectDesc" text="Descrição do projecto*" />
                        <TextArea id="projectDesc" placeholder="Fale-nos sobre a sua ideia, objectivos e necessidades..."/>
                    </div>
                    <button  className={`${style.button} fadeIn`}><a href=""></a>Enviar pedido <Arrow /></button>
                </form>
            </div>
        </section>
    )
}