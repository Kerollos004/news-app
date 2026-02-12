import Nav from "./component/nav/nav"
import News from "./component/news/news"
import"./app.css"
import { useState } from "react"
function App() {
  const[category , setCategory] = useState("general")
  return (
    <>
      <Nav setCategory={setCategory} />
      <News category={category}/>
    </>
)
}

export default App
