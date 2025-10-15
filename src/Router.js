import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Musica from "./components/Musica";
import Cine from "./components/Cine";
import FormSimple from "./components/FormSimple";

export default function Router() {

    return(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/musica" element={<Musica />} />
                <Route path="/cine" element={<Cine />} />
                <Route path="/form" element={<FormSimple/>}/>
            </Routes>
        </BrowserRouter>
    )


}