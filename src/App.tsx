import gsap, { ScrollTrigger } from "gsap/all";

import NavBare from "./components/NavBar";
import HeroSection from "./sections/HeroSection";

type Props = {};

gsap.registerPlugin(ScrollTrigger);

function App({}: Props) {
  return (
    <main>
      <NavBare />
      <HeroSection />
    </main>
  );
}

export default App;
