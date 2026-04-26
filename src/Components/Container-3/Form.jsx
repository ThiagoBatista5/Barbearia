import "./form.css";

function Formulario() {
  return (
    <div>
      <div className="cabeca-form">
        <form className="Conteudo-form">
          <p className="p-form">𝕾𝖊𝖒 𝕰𝖘𝖕𝖊𝖗𝖆</p>
          <h1 className="Titulo-form">𝔄𝔤𝔢𝔫𝔡𝔢 </h1>
          <br />
          <span className="hr-t2">ℌ𝔬𝔯𝔞𝔯𝔦𝔬</span>
          <p className="texto">
            𝕰𝖘𝖈𝖔𝖑𝖍𝖆 𝖔 𝕸𝖊𝖑𝖍𝖔𝖗 𝕳𝖔𝖗𝖆𝖗𝖎𝖔 𝕻𝖗𝖆 𝖁𝖔𝖈𝖊
            <br />
            𝖈𝖔𝖓𝖋𝖎𝖗𝖒𝖆𝖈𝖆𝖔 𝖎𝖒𝖊𝖉𝖎𝖆𝖙𝖆 𝖕𝖔𝖗 𝖜𝖍𝖆𝖙𝖘𝕬𝖕𝖕
          </p>
          <label>𝔑𝔬𝔪𝔢 ℭ𝔬𝔪𝔭𝔩𝔢𝔱𝔬</label>
          <input type="text" placeholder=" 𝔑𝔬𝔪𝔢 ℭ𝔬𝔪𝔭𝔩𝔢𝔱𝔬" />
          <label>𝔚𝔥𝔞𝔱𝔰𝔄𝔭𝔭</label>
          <input type="number" placeholder="(--) ----- ----" />
          <label>𝔖𝔢𝔯𝔳𝔦𝔠𝔬</label>
          <input type="number" placeholder="𝔙𝔞𝔩𝔬𝔯 𝔡𝔬 𝔠𝔬𝔯𝔱𝔢"/>
          <label>𝔇𝔞𝔱𝔞</label>
          <input type="date" placeholder="Escolher Data" />
          <label>ℌ𝔬𝔯𝔞𝔯𝔦𝔬</label>
          <input type="time"/>
          <button className="confirm-agendamento">𝕬𝖌𝖊𝖓𝖉𝖆𝖗</button>
        </form>
      </div>
    </div>
  );
}
export default Formulario;
