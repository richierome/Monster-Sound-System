import "./App.css";
import ZombieSprite from "./components/ZombieSprite";

function App() {
  const base = import.meta.env.BASE_URL;

  return (
    <div className="app">

      {/* Hero Section */}
      <section className="section hero">
        <h1 className="title">Monster Sound</h1>
        <p style={{ fontWeight: "bold" }}>Live Audio by Dave Lopez</p>

        <div className="image-box-title" style={{ paddingTop: "2rem" }}>
          
          <img src={base + "images/mixer3.jpg"} alt="Live mixing setup" />
        </div>
      </section>

      {/* Bio Section */}
      <section className="section bio">
        <h2 style={{ fontWeight: "bold" }}>Areas of Service:</h2>

        <p>
          Inland Empire, Orange County, and Los Angeles County.<br /><br />

          I am a professional live audio engineer specializing in concerts, punk rock shows, and a wide range of social and live events. I am committed to delivering clear, powerful sound that enhances every performance and creates a memorable experience for audiences.<br /><br />

          No event is too small or too large. I take pride in providing reliable, high-quality audio support tailored to the unique needs of each show.<br /><br />

          Please feel free to reach out to discuss your event. Let’s make your show sound exceptional.
        </p>

        <div className="image-grid">
          <div className="image-box">
            <img src={base + "images/dave1.png"} alt="Live mixing setup" />
          </div>

          <div className="image-box">
            <img src={base + "images/dave2.png"} alt="Concert sound system" />
          </div>

          <div className="image-box">
            <img src={base + "images/dave3.png"} alt="Stage audio setup" />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section gallery">
        <h2 style={{ fontWeight: "bold" }}>Sound System</h2>

        <div className="image-grid">
          <div className="image-box">
            <img src={base + "images/speaker2.jpeg"} alt="Live mixing setup" />
          </div>

          <div className="image-box">
            <img src={base + "images/speaker3.jpeg"} alt="Concert sound system" />
          </div>

          <div className="image-box">
            <img src={base + "images/speaker4.jpeg"} alt="Stage audio setup" />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section contact">
        <h2 style={{ fontWeight: "bold" }}>Contact</h2>
        <p style={{ fontWeight: "bold" }}>
          <a href="mailto:m.mash.dl46@gmail.com" style={{ color: "white" }}>
            m.mash.dl46@gmail.com
          </a>
        </p>

        <ZombieSprite />
      </section>

    </div>
  );
}

export default App;