import NavBar from "../NavBar/NavBar"
import style from './Header.module.css'
//import {FaArrow} from 'react-icons/fa'


export default function Header() {

    return (
        <header className={style.header}>
          <NavBar/>
        </header>
    )
}