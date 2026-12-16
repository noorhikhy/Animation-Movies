import { items} from "../data/items";

function Home(){
    return(
        <div>
            <h1> Welcome To Animation Movies Collection</h1>
        
        <p>
            Explore Our favourite animated movies!
        </p>

        <h2>
            Total Movies: {items.length}
        </h2>
        </div>
    );

}

export default Home;