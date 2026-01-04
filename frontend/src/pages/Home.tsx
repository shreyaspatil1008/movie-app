import MovieCard from "../components/MovieCard.tsx";
import {useEffect, useState} from "react";
import {getPopularMovies, searchMovies} from "../services/api.ts";
import "../css/Home.css";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    useEffect(()=>{
        const loadPopularMovies = async () => {
            try{
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            }catch (e) {
                console.log(e)
                setError('Failed to fetch popular movies.')
            } finally {
                setLoading(false)
            }
        }
        loadPopularMovies()
    },[])

    const handleSubmit = async (e: any) => {
        e.preventDefault()
        if(!searchQuery.trim()) return
        if(loading) return
        setLoading(true);
        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setError('')
        }catch (e) {
            console.log(e)
            setError("Failed to search movies...")
        } finally {
            setLoading(false)
        }
        setSearchQuery("");
    }

    return <div className="home">
        <form onSubmit={handleSubmit} className='search-form'>
            <input type="text"
                   placeholder="Search movies..."
                   className="search-input"
                   value={searchQuery}
                   onChange={(e) => setSearchQuery(e.target.value)}/>
            <button type="submit" className="search-button">
                Search
            </button>
        </form>

        {error && <div className="error-message">{error}</div>}

        {loading ? (
            <div className="loading">Loading...</div>
        ) : (<div className="movies-grid">
            {movies.map(
                (movie) => (
                        <MovieCard movie={movie} key={movie.id}/>
                    )
            )}
        </div>
        )}
    </div>
}

export default Home