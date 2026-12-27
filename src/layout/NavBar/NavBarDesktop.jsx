import style from './Navbar.module.css'
import logo from '../../assets/logo-navbar.PNG'



export default function NavbarDesktop() {

    return (
        <nav className={style.navBarDesktop}>
            <a href='#Hero' className={style.logo}>
                <img src={logo} alt=" " />
                <p>WEVE<span>Digital</span></p>
            </a>

            <ul>
                <li>
                    <a href='#Hero' onClick={() => closeMenuBar(false)}>Início</a>
                </li>
                <li>
                    <a href='#About' onClick={() => closeMenuBar(false)}>Sobre</a >
                </li>
                <li>
                    <a href='#Services' onClick={() => closeMenuBar(false)}>Serviços</a >
                </li>
                <li>
                    <a href='#Projects' onClick={() => closeMenuBar(false)}>Portefólio</a >
                </li>
                <li>
                    <a href='#Contacts' onClick={() => closeMenuBar(false)}>Contacto</a>
                </li>
            </ul>

            <button className={style.btn} ><a href="#Contacts">Pedir Orçamento</a> </button>
        </nav>
    )
}