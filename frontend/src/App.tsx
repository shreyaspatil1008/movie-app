import {Route, Routes} from 'react-router-dom';
import './css/App.css'
import Favourite from "./pages/Favourites.tsx";
import Home from "./pages/Home.tsx";
import NavBar from "./components/NavBar.tsx";
import {MovieProvider} from "./context/MovieContext.tsx";


function App() {
    return (
        <MovieProvider>
            <NavBar/>
        <main className='main-content'>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/favourites' element={<Favourite/>}/>

        </Routes>
        </main>
        </MovieProvider>)
}

export default App
