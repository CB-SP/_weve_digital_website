import NavbarDesktop from './NavBarDesktop'
import NavbarMobile from './NavBarMobile'

import { useState, useEffect } from "react";


export default function Navbar() {
    const [isMobile, setIsMobile] = useState (
        window.matchMedia("(max-width: 990px)").matches
    )

    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 990px)")

        const handleChange = (e) => {
            setIsMobile(e.matches)
        }

        mediaQuery.addEventListener("change", handleChange)

        return (() => {
            mediaQuery.removeEventListener("change", handleChange)
        })
    }, [])

    return isMobile ? <NavbarMobile /> : <NavbarDesktop />
}