import "./Hero.scss";
function Hero() {
  return (
    <main className="hero">
      <div className="hero__sky">
        <div className="hero__moon" />

        <div className="hero__title">
          <span>A little nightmare</span>
          <h1>is on the way...</h1>
        </div>

        <div className="hero__hill">
          <div className="hero__hill-back" />

          <div className="hero__hill-front">
            <div className="hero__spiral" />
            <div className="hero__spiral-inner" />
          </div>
        </div>
      </div>
    </main>
  );
}

export default Hero;
