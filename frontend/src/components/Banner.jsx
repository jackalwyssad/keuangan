import bgImage from "../assets/background1.png";

function Banner() {
  const styles = {
    banner: {
      height: "138px",
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
    },
  };

  return <div style={styles.banner}></div>;
}

export default Banner;