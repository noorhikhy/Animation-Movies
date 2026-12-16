import { BrowserRouter,Routes,Route } from "react-router-dom";

import Navbar from "./components/NavBar";
import Home from "./pages/Home";
import Items from "./pages/Items";
import ItemDetail from "./pages/ItemDetails";
import About from "./pages/About";


function App(){
  return (

    <BrowserRouter>
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/items" element={<Items />} />
      <Route path="/items/:id" element={<ItemDetail />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={ <h1> 404 - Page Not Found</h1> }/>



    </Routes>
    </BrowserRouter>
  );
}

export default App;