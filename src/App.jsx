import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Hero Section */}
      <section className="section hero">
        <h1 className="title">Monster Sound</h1>
        <p style={{ fontWeight: "bold" }}>Live Audio by Dave Lopez</p>
         <div className="image-box-title" style={{paddingTop:"2rem"}}>
            <img src="/images/mixer3.jpg" alt="Live mixing setup" />
          </div>
      </section>

      {/* Bio Section */}
      <section className="section bio">
        <h2 style={{ fontWeight: "bold" }} >About Me</h2>
        <p>
          Areas of Service: Los Angeles County, Orange County, and Inland Empire, 
          Based in Riverside, California.

          I am a professional live audio engineer specializing in concerts, punk rock shows, and a wide range of social and live events. I am committed to delivering clear, powerful sound that enhances every performance and creates a memorable experience for audiences.

          No event is too small or too large. I take pride in providing reliable, high-quality audio support tailored to the unique needs of each show.

          Please feel free to reach out to discuss your event. Let’s make your show sound exceptional.
        </p>

         <div className="image-grid">
          <div className="image-box">
            <img src="/images/dave1.jpg" alt="Live mixing setup" />
          </div>

          <div className="image-box">
            <img src="/images/dave2.jpg" alt="Concert sound system" />
          </div>

          <div className="image-box">
            <img src="/images/dave3.jpg" alt="Stage audio setup" />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section gallery">
      <h2 style={{fontWeight: "bold"}}>Sound System</h2>
        <div className="image-grid">
          <div className="image-box">
            <img src="/images/speaker2.jpeg" alt="Live mixing setup" />
          </div>

          <div className="image-box">
            <img src="/images/speaker3.jpeg" alt="Concert sound system" />
          </div>

          <div className="image-box">
            <img src="/images/speaker4.jpeg" alt="Stage audio setup" />
          </div>
        </div>

      </section>

      {/* Contact Section */}
      <section className="section contact">
        <h2 style={{fontWeight: "bold"}}>Contact</h2>
        <p style={{fontWeight: "bold"}}>
         <a href="m.mash.dl46@gmail.com" style={{color: "white"}}>m.mash.dl46@gmail.com</a>
        </p>
      </section>

    </div>
  );
}

export default App;