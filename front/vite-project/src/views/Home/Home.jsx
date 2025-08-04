import "./home.css";
import violin1 from "../../assets/images/violin1.jpg";
import violin2 from "../../assets/images/violin2.jpg";
import violin3 from "../../assets/images/violin3.jpg";

const Home = () => {
  return (
    <div className="home-container">
      <header className="hero">
        <h1>Clases de Violín Personalizadas</h1>
        <p>Descubre el arte de la música y mejora tu bienestar a través del violín</p>
      </header>

      <section className="about">
        <h2>¿Por qué aprender violín?</h2>
        <p>
          El violín no solo es un instrumento hermoso, también estimula el cerebro, mejora la memoria,
          la concentración y reduce el estrés. Aprender a tocarlo te brinda disciplina, creatividad y una
          profunda conexión emocional con la música.
        </p>
      </section>

      <section className="benefits">
        <h2>Beneficios de estudiar música</h2>
        <ul>
          <li>🎵 Mejora la coordinación y la motricidad fina</li>
          <li>🧠 Aumenta la capacidad de concentración y memoria</li>
          <li>🎯 Fomenta la disciplina y la constancia</li>
        </ul>
      </section>

      <section className="gallery">
        <div className="gallery-images">
          <img src={violin1} alt="Violín 1" />
          <img src={violin2} alt="Violín 2" />
          <img src={violin3} alt="Violín 3" />
        </div>
      </section>

      <section className="cta">
        <h2>¡Empieza hoy!</h2>
        <p>Ofrecemos clases para todos los niveles, desde principiantes hasta avanzados.</p>
      </section>
    </div>
  );
};

export default Home;
