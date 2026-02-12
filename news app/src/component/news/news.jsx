import "./news.css"
import image from "../../assets/news.jpg"
import { useEffect, useState } from "react"
const apiKey = "9aee573d593c4927908d479b0643f6f1"
export default function News({category}) {
    const [data, setData] = useState([])
    useEffect(() => {
        const apiUrl = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${apiKey}`
        async function getData() {
            try {
                let response = await fetch(apiUrl)
                let results = await response.json()
                setData(results.articles)
            }   
            catch (err) {
                console.error(err)
            }
        }
        getData()
    } , [category])


    let newsHtml = data.map((news, index) => {
        return (
            <div key={index} className="new">
                <img
                    src={news.urlToImage && news.urlToImage.trim() !== "" ? news.urlToImage : image}
                    alt= "img"
                    onError={(e) => { e.currentTarget.src = image }} 
                />
                <h3>{news.title}</h3>
                <p>{news.description ? news.description : "no content loaded"}</p>
                <a href={news.url}>view more</a>
            </div>
        )
    })
    return (
        <div className="news-container">
            <h3 className="title"> our news</h3>
            <div className="news-wrap">
                {newsHtml}
            </div>
        </div>
    )
}