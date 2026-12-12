import { Box, Typography } from "@mui/joy";
import "./App.css";
import BioCard from "./components/BioCard";
import EventCard from "./components/EventCard";
import ImageTextCard from "./components/ImageCard";

function App() {
  return (
    <div className="App">
      <header className="head">
        <BioCard />
      </header>
      <div className="upper">
        <Box sx={{
            display: "flex",
            gap: 2,
            mt: 2,
          }}>
          <Typography level="h1">
            Projets
          </Typography>
        </Box>
        <div className="projects">
        <ImageTextCard title="Carrefour 360" link="https://drone360.jflarouche.ca/" imageUrl="./Drone.png" color="#cfcfcf" />
	      <ImageTextCard title="EBock" link="https://ebock.shop" imageUrl="./EBock.png" color="#BC91FF" />
        <ImageTextCard title="Coming soon..." link="" imageUrl="./stopwatch.png" color="#ffffff" />
        </div>
      </div>
      <div className="lower">
        <Box sx={{
            display: "flex",
            gap: 2,
            mt: 2,
          }}>
          <Typography level="h1">
            Événements
          </Typography>
        </Box>
        <EventCard title="Coveo Blitz 2027" paragraph="Coveo Blitz est une compétition de programmation d'algorithmes qui fait s'affronter des équipes d'étudiant.es collégiaux et universitaires." primaryColor="#170d06" secondaryColor="#ffd767" />
        <EventCard title="JDIS Games 2026" paragraph="" primaryColor="#81d8e6" secondaryColor="#dc7739" />
        <EventCard title="DCI Summer Camp 2026" paragraph="" primaryColor="#ee791a" secondaryColor="#3e4b25" />
        <EventCard title="Shacks UdeS 2025" paragraph="" primaryColor="#3e601b" secondaryColor="#c07616" />
      </div>
      <footer className="foot">
        <p>© {new Date().getFullYear()} JF Larouche Portfolio</p>
      </footer>
    </div>
  );
}

export default App;
