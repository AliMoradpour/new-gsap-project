import NavBare from "./components/NavBar";
import HeroSection from "./sections/HeroSection";

type Props = {};

function App({}: Props) {
  return (
    <main>
      <NavBare />
      <HeroSection />
    </main>
  );
}

export default App;
