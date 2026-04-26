import "./App.css";
import { Routes, Route } from "react-router-dom";
import Header from "./Components/Inicio/Header";
import Section1 from "./Components/Container-1/Section-1";
import Servicos from "./Components/Container-2/Servicos";
import Formulario from "./Components/Container-3/Form";
import Footer from "./Components/Container-4/Footer";

function App() {
  return (
    <div>
      <Header />
      <Section1 />
      <Servicos />
      <Formulario />
      <Footer />
    </div>
  );
}

export default App;
