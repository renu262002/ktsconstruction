import { BrowserRouter,Routes,Route} from "react-router-dom";
import { NavBar } from "./Components/NavBar/NavBar";
import './App.css';
import { Home } from "./Pages/Home";
import { Footer } from "./Components/Footer/Footer";
import { DevelopedBy } from "./Components/DevelopedBy/DevelopedBy";

function App() {
  return (
    <BrowserRouter>
    <NavBar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
    </Routes>
    <Footer/>
    <DevelopedBy/>

    
    </BrowserRouter>
  );
}

export default App;
