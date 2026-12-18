import { Box, Typography } from "@mui/joy";
import "./App.css";
import BioCard from "./components/BioCard";
import EventCard from "./components/EventCard";
import ImageCard from "./components/ImageCard";
import translations from "./translation.json";
import { useState } from "react";
import LanguageButton from "./components/LanguageButton";

function App() {

  const [lang, setLang] = useState(localStorage.getItem("lang") || "fr");

  return (
    <div className="App">
      <header className="header">
        <BioCard lang={lang} />
        <LanguageButton lang={lang} setLang={setLang} />
      </header>
      <div className="upper">
        <Box sx={{
            display: "flex",
            gap: 2,
            mt: 2,
          }}>
          <Typography level="h1">
            {lang === "en" ? translations.projects.en : translations.projects.fr}
          </Typography>
        </Box>
        <div className="projects">
        <ImageCard title="Carrefour 360" link="https://drone360.jflarouche.ca/" imageUrl="./Drone.png" color="#cfcfcf" />
	      <ImageCard title="EBock" link="https://ebock.shop" imageUrl="./EBock.png" color="#bc91ff" />
        <ImageCard title="Guitar Hero (S2-P04)" link="https://jeu-guitare.jflarouche.ca" imageUrl="./GH.png" color="#b1bbd6" />
        <ImageCard title={lang === "en" ? translations.coming_soon.en : translations.coming_soon.fr} link="" imageUrl="./stopwatch.png" color="#ffffff" />
        </div>
      </div>
      <div className="lower">
        <Box sx={{
            display: "flex",
            gap: 2,
            mt: 2,
          }}>
          <Typography level="h1">
            {lang === "en" ? translations.events.en : translations.events.fr}
          </Typography>
        </Box>
        <EventCard title="Coveo Blitz 2027" general={lang === "en" ? translations.coveo_blitz_general.en : translations.coveo_blitz_general.fr} theme={lang === "en" ? translations.cb_2027_theme.en : translations.cb_2027_theme.fr} personal={lang === "en" ? translations.cb_2027_personal.en : translations.cb_2027_personal.fr} primaryColor="#170d06" secondaryColor="#ffd767" />
        <EventCard title="United CTF 2026" general={lang === "en" ? translations.united_ctf_general.en : translations.united_ctf_general.fr} theme={lang === "en" ? translations.uctf_2026_theme.en : translations.uctf_2026_theme.fr} personal={lang === "en" ? translations.uctf_2026_personal.en : translations.uctf_2026_personal.fr} primaryColor="#fdfdfd" secondaryColor="#262626"/>
        <EventCard title="JDIS Games 2026" general={lang === "en" ? translations.jdis_games_general.en : translations.jdis_games_general.fr} theme={lang === "en" ? translations.jg_2026_theme.en : translations.jg_2026_theme.fr} personal={lang === "en" ? translations.jg_2026_personal.en : translations.jg_2026_personal.fr} primaryColor="#81d8e6" secondaryColor="#dc7739" />
        <EventCard title="DCI Summer Camp 2026" general={lang === "en" ? translations.dci_summer_camp_general.en : translations.dci_summer_camp_general.fr} theme={lang === "en" ? translations.dsc_2026_theme.en : translations.dsc_2026_theme.fr} personal={lang === "en" ? translations.dsc_2026_personal.en : translations.dsc_2026_personal.fr} primaryColor="#ee791a" secondaryColor="#3e4b25" />
        <EventCard title="Shacks UdeS 2025" general={lang === "en" ? translations.shacks_udes_general.en : translations.shacks_udes_general.fr} theme={lang === "en" ? translations.shacks_2025_theme.en : translations.shacks_2025_theme.fr} personal={lang === "en" ? translations.shacks_2025_personal.en : translations.shacks_2025_personal.fr} primaryColor="#3e601b" secondaryColor="#c07616" />
      </div>
      <footer className="footer">
        <p>© {new Date().getFullYear()} JF Larouche Portfolio</p>
      </footer>
    </div>
  );
}

export default App;
