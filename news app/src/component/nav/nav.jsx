import { useEffect, useState } from "react"
import "./nav.css"
export default function Nav({ setCategory  }) {
    const[active , setActive] = useState("general")
    const [menu, setMenu] = useState(false)
    const [mode, setMode] = useState("bi bi-moon")
    function handleDarkMode() {
        if (mode === "bi bi-moon" ) {
            setMode("bi bi-brightness-high")
            document.body.classList.add("dark-mode")
            localStorage.setItem("mode" , "dark-mode")
        }
        else {
            setMode("bi bi-moon")
            document.body.classList.remove("dark-mode")
            localStorage.setItem("mode" , "light-mode")
        }
    }
    useEffect(() => {
        let currentMode = localStorage.getItem("mode")
        if (currentMode === "dark-mode") {
            document.body.classList.add("dark-mode")
        }
        else {
            document.body.classList.remove("dark-mode")
        }
    } , [])
    return (
        <nav>
                <h3>news app</h3>
                <ul className={menu?"active":""}>
                    <li><a className={active === "general" ? 'active' :""} onClick={(e)=>{
                        e.preventDefault()
                        setCategory("general")
                        setActive("general")
                    }} href="#">general</a></li>
                    <li><a className={active === "entertainment" ? 'active' :""}  onClick={(e)=>{
                        e.preventDefault()
                        setCategory("entertainment")
                        setActive("entertainment")
                    }} href="#">entertainment</a></li>
                    <li><a className={active === "health" ? 'active' :""}  onClick={(e)=>{
                        e.preventDefault()
                        setCategory("health")
                        setActive("health")
                    }} href="#">health</a></li>
                    <li><a className={active === "science" ? 'active' :""}  onClick={(e)=>{
                        e.preventDefault()
                        setCategory("science")
                        setActive("science")
                    }} href="#">science</a></li>
                    <li><a className={active === "sports" ? 'active' :""}   onClick={(e)=>{
                        e.preventDefault()
                        setCategory("sports")
                        setActive("sports")
                    }} href="#">sports</a></li>
                </ul>
            <div className="icons">
                <i className={mode} onClick={handleDarkMode}></i>
                <i onClick={() => {
                    setMenu(!menu)
                }} className="bi bi-list menu-btn"></i>
            </div>
        </nav>
    )
}