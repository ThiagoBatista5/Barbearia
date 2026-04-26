import "./Servicos.css";
function Servicos() {
  const handleScroll = () => {
    document.getElementById("formulario").scrollIntoView({
      behavior: "smooth",
    });
  };
  return (
    <div>
      <div className="main-2">
        <span className="linha-3"></span>
        <h1 className="Precos">
          𝕹𝖔𝖘𝖘𝖔𝖘<span className="precos-2">𝕾𝖊𝖗𝖛𝖎𝖈𝖔𝖘</span>
        </h1>
      </div>
      <div className="main-precos">
        <div id="corte-classico">
          <h1 id="h1-preco1">ℭ𝔬𝔯𝔱𝔢 ℭ𝔩𝔞𝔰𝔰𝔦𝔠𝔬</h1>
          <p id="paragrafo1">𝔇𝔬 𝔇𝔢𝔤𝔯𝔞𝔡𝔢 𝔭𝔢𝔯𝔣𝔢𝔦𝔱𝔬 𝔞𝔬 ℭ𝔬𝔯𝔱𝔢 𝔖𝔬𝔠𝔦𝔞𝔩 ℑ𝔪𝔭𝔢𝔠𝔞𝔳𝔢𝔩.</p>
          <span id="linha-preco"></span>
          <h2 className="valor-preco">𝟏𝟗,𝟗𝟗</h2>
          <p id="preco-1">𝕽$</p>
          <button id="agendamento" onClick={handleScroll}>
            𝕬𝖌𝖊𝖓𝖉𝖆𝖒𝖊𝖓𝖙𝖔
          </button>
        </div>
        <div id="barba-completa">
          <h1 id="h1-preco2">𝔅𝔞𝔯𝔟𝔞 ℭ𝔬𝔪𝔭𝔩𝔢𝔱𝔞</h1>
          <p id="paragrafo2">𝔐𝔬𝔡𝔢𝔩𝔞𝔤𝔢𝔪, 𝔄𝔭𝔞𝔯𝔞𝔤𝔢𝔪 𝔢 𝔉𝔦𝔫𝔞𝔩𝔦𝔷𝔞𝔠𝔞𝔬.</p>
          <span id="linha-preco"></span>
          <h2 className="valor-preco">𝟏𝟒,𝟗𝟗</h2>
          <p id="preco-2">𝕽$</p>
          <button id="agendamento" onClick={handleScroll}>
            𝕬𝖌𝖊𝖓𝖉𝖆𝖒𝖊𝖓𝖙𝖔
          </button>
        </div>
        <div id="corte-barba">
          <h1 id="h1-preco3"> ℭ𝔬𝔯𝔱𝔢 + 𝔅𝔞𝔯𝔟𝔞</h1>
          <p id="paragrafo3">ℭ𝔬𝔪𝔟𝔬 𝔭𝔢𝔯𝔣𝔢𝔦𝔱𝔬 𝔭𝔞𝔯𝔞 𝔮𝔲𝔢𝔪 𝔮𝔲𝔢𝔯 𝔰𝔞𝔦𝔯 𝔯𝔢𝔫𝔬𝔳𝔞𝔡𝔬</p>
          <span id="linha-preco"></span>
          <h2 className="valor-preco">𝟑𝟒,𝟗𝟗</h2>
          <p id="preco-3">𝕽$</p>
          <button id="agendamento" onClick={handleScroll}>
            𝕬𝖌𝖊𝖓𝖉𝖆𝖒𝖊𝖓𝖙𝖔
          </button>
        </div>
      </div>
    </div>
  );
}

export default Servicos;
