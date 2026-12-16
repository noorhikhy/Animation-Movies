import { NavLink} from "react-router-dom";

function Navbar(){
    return(
        <nav>
            <h2>AniMovies</h2>

            <NavLink to="/">Home</NavLink>
             <NavLink to="/items">Items</NavLink>
              <NavLink to="/about">About</NavLink>
        </nav>
    );
}

export default Navbar;