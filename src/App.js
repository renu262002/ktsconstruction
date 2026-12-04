import { BrowserRouter,Routes,Route} from "react-router-dom";
import { NavBar } from "./Components/NavBar/NavBar";
import './App.css';
import { Home } from "./Pages/Home";
import { Footer } from "./Components/Footer/Footer";
import { DevelopedBy } from "./Components/DevelopedBy/DevelopedBy";
import { AboutusPage } from "./Pages/AboutusPage";
import { ServicesPage } from "./Pages/ServicesPage";
import { ProjectPage } from "./Pages/ProjectPage";
import { ContactusPage } from "./Pages/ContactusPage";
import { ResidentialConstruction } from "./Pages/ResidentialConstruction";
import { CommercialConstruction } from "./Pages/CommercialConstruction";
import {InteriorDesignandEstimation} from "./Pages/InteriorDesignandEstimation";
import { TwoDandThreeDElevation } from "./Pages/TwoDandThreeDElevation";
import { Renovation } from "./Pages/Renovation";
import { RealEstate } from "./Pages/RealEstate";

function App() {
  return (
    <BrowserRouter>
    <NavBar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<AboutusPage/>}/>
      <Route path="/services" element={<ServicesPage/>}/>
      <Route path="/projects" element={<ProjectPage/>}/>
      <Route path="/contact" element={<ContactusPage/>}/>
      <Route path="/services/residential-construction" element={<ResidentialConstruction/>}/>
      <Route path="/services/commercial-construction" element={<CommercialConstruction/>}/>
      <Route path="/services/interior-design" element={<InteriorDesignandEstimation/>}/>
      <Route path="/services/architectural-design" element={<TwoDandThreeDElevation/>}/>
      <Route path="/services/renovations" element={<Renovation/>}/>
      <Route path="/real-estate" element={<RealEstate/>}/>
      

    </Routes>
    <Footer/>
    <DevelopedBy/>

    
    </BrowserRouter>
  );
}

export default App;
