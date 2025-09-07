import MovieCard from "../components/MovieCard"
import {useState} from "react"

function Home() {

    const [ searchQuery, setSearchQuery ] = useState("");

    const movies =[
        {id: 1, title: "12 Angry Men", release_data: "1957"},
        {id: 2, title: "The Goonies", release_date: "1985"},
        {id: 3, title: "Inception", release_date: "2010"}
    ]

    const handleSearch = (e) => {
        e.preventDefault()
        alert(searchQuery)
        setSearchQuery("")
    };

    return <div className="home">
        <form onSubmit={handleSearch} className="search-form">
            <input 
                type="text" 
                placeholder="Search for a movie..." 
                className="search-input" 
                value={searchQuery}
                onChange={ (e) => setSearchQuery(e.target.value) }
            />
            <button type="submit" className="search-btn">Search</button>
        </form>

        <div className="movies-grid">
            {
                movies.map(
                    movie => movie.title.toLowerCase().startsWith(searchQuery) && 
                    (<MovieCard movie={movie} key={movie.id}/>)
                )
            }
        </div>
    </div>
}

export default Home
