import '../css/Favorites.css'
import { useMovieContext } from '../context/MovieContext';
import MovieCard from "../components/MovieCard.tsx";

function Favourite() {
    const {favourites} = useMovieContext()
    if (favourites.length > 0) {
        return <div className='favorites'>
                <h2>Your Favourite Movies</h2>
                <div className='movies-grid'>
                    {favourites.map((movie) =>
                        <MovieCard key={movie.id} movie={movie}/>
                    )}
                </div>
            </div>
    }
    return <div className='favorites-empty'>
            <h2>No Favourite movies yet</h2>
            <p>Start adding your favourite movies and those will start appearing here</p>
        </div>
}
export default Favourite