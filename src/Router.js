import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Musica from "./components/Musica";
import Cine from "./components/Cine";
import FormSimple from "./components/FormSimple";
import Collatz from "./components/Collatz";
import TablaMultiplicar from "./components/TablaMultiplicar";
import TablaMultiplicarv2 from "./components/TablaMultiplicarV2";
import SeleccionMultiple from "./components/SeleccionMultiple";

export default function Router() {

    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/musica" element={<Musica />} />
                <Route path="/cine" element={<Cine />} />
                <Route path="/form" element={<FormSimple/>}/>
                <Route path="/collatz" element={<Collatz/>}/>
                <Route path="/tabla" element={<TablaMultiplicar/>}/> 
                <Route path="/tablav2" element={<TablaMultiplicarv2/>}/> 
                <Route path="/multiple" element={<SeleccionMultiple/>}/> 
            </Routes>
        </BrowserRouter>
    )


}