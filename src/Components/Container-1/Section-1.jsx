import "./section1.css";
import Logo from "../Inicio/Logo.png"
function Section1() {
  const handleScroll = () =>{
  document.getElementById('formulario').scrollIntoView({
    behavior:'smooth'
    }
  )}
  return (
    <div>
      <div className="main">
      <section>
        <img id="logo-inicio" src={Logo}/>
        <p className="loc">𝓔𝓢𝓣 . ϩ008</p>
        <span className="linha2"></span>
        <p className="loc2">𝓡𝓮𝓬𝓲𝓯𝓮, 𝓟𝓔</p>
      </section> 
      <button className="botao-agendar"onClick={handleScroll}>𝕬𝖌𝖊𝖓𝖉𝖆𝖗</button>
      <a href="#barba-completa" className="botao-servicos">𝔖𝔢𝔯𝔳𝔦𝔠𝔬𝔰 </a>
      </div>
    </div>
  );
}

export default Section1