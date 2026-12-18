import style from './Projects.module.css'


export default function Projects() {

    return (
        <section className={style.projectSection} id='Projects'>
            <div  className={`${style.sectionTitle} fadeIn`}>
                <hr />
                <h5> Projectos</h5>
            </div>

            <div className={style.descTitle}>
                <h1 className='fadeIn'>Trabalho que dá forma às ideias.</h1>
                <p className='fadeIn'>Uma seleção visual reservada para projetos autorizados da WEVE Digital.</p>
            </div>
            <div className={style.projects}>
                <div  className={`${style.project} fadeIn`}>Project 1</div>
                <div  className={`${style.project} fadeIn`}>Project 2</div>
                <div  className={`${style.project} fadeIn`}>Project 3</div>
            </div>
        </section>
    )
}