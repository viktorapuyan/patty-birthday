
import { motion } from "motion/react";
import { Heart, ArrowRight } from "lucide-react";
import Navbar from "./components/Navbar";
import Gallery from "./components/Gallery";
import Letter from "./components/Letter";
import MusicPlayer from "./components/MusicPlayer";
import BirthdayCake from "./components/BirthdayCake";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <section id="home" className="welcome-page">
          <div className="welcome-decorations" aria-hidden="true">
            {Array.from({ length: 3 }, (_, row) => [
              "/images/bubu dudu.gif",
              "/images/bubu cute.gif",
              "/images/bubu queen.gif",
              "/images/bubu birthday.gif",
              "/images/bubu-cute-bubu-adorable.gif",
              "/images/bubu-dudu-sseeyall.gif",
              "/images/bubu-dudu (1).gif",
              "/images/dudu kiss.gif",
            ].map((src, index) => (
              <img
                key={`${row}-${src}`}
                src={src}
                alt=""
                className={`welcome-gif welcome-gif-row-${row + 1}`}
              />
            )))}
          </div>
          <motion.div
            className="welcome-card"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <h1>Happy Birthday, Baby!</h1>

            <p>
              I hope you like your surprise :D
            </p>

            <a href="#memories" className="start-button">
              Open your surprise
              <ArrowRight size={18} />
            </a>


          </motion.div>
        </section>

        <Gallery />
        <Letter />
        <BirthdayCake />
      </main>
      <MusicPlayer />
    </>
  );
}

export default App;

