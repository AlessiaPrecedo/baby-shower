import "./Hero.scss";
import BabyJack from "../../components/BabyJack/BabyJack";
function Hero() {
  const babies = [
    {
      id: 1,
      variant: "jump",
      message: "¡Ya quiero conocerte!",
      position: { left: "15%", top: "72%" },
    },
    {
      id: 2,
      variant: "sleepy",
      message: "Shhh... estoy soñando",
      position: { left: "72%", top: "78%" },
    },
    {
      id: 3,
      variant: "wiggle",
      message: "¡Ups! Me moví",
      position: { left: "45%", top: "83%" },
    },
    {
      id: 4,
      variant: "heart",
      message: "Un besito para vos",
      position: { left: "85%", top: "65%" },
    },
  ];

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
            <svg
              className="hero__spiral-svg"
              viewBox="0 0 300 300"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="hero__spiral-path"
                d="
      M 150 10
      C 240 10, 290 80, 270 160
      C 250 240, 160 290, 80 260
      C 10 230, 0 150, 50 100
      C 100 50, 190 60, 210 120
      C 230 180, 180 230, 130 220
      C 90 210, 80 170, 110 140
      C 140 110, 180 130, 175 160
      C 170 185, 140 190, 130 170
      C 125 155, 140 145, 150 155
    "
              />
            </svg>
          </div>
        </div>
        {babies.map((baby) => (
          <BabyJack
            key={baby.id}
            variant={baby.variant}
            message={baby.message}
            position={baby.position}
          />
        ))}
      </div>
    </main>
  );
}

export default Hero;
