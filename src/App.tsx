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
        <EventCard title="Coveo Blitz 2027" general="Coveo Blitz est une compétition de programmation d'algorithmes conçue et organisée par Coveo qui fait s'affronter des équipes d'étudiant.es collégiaux et universitaires. L'inscription des équipes comprend un premier défi à relever avec un classement en temps réel pour se comparer aux autres équipes qui souhaitent se qualifier ou simplement participer au défi. La compétition met en affrontement direct les équipes." theme="Édition 2027 : Les dinosaures! Les équipes doivent causer l'extinction des dinosaures de la manière la plus efficace possible. Une carte est générée pendant la partie et des vagues de dinosaures inconnues apparaîssent à une fréquence définie et se déplacent dessus. L'arsenal de l'équipe est composé de météorites et d'éruptions volcaniques qui pourront s'abbatre sur les dinosaures qui cherchent à éviter ces dangers et continuer à progresser sur la carte. Il faut éliminer les plus grands groupes le plus rapidement possible afin d'obtenir un nombre important de points. Chaque espèce a son comportement et la carte peut être faite de différent biômes, les algorithmes doivent donc s'adapter automatiquement à cette réalité évolutive." personal="Ressenti personnel : À venir suite à l'événement..." primaryColor="#170d06" secondaryColor="#ffd767" />
        <EventCard title="United CTF 2026" general="UnitedCTF est une compétition universitaire en cybersécurité de type CTF (Capture The Flag), réalisée par une collaboration entre plusieurs clubs informatiques universitaires (DCIÉTS, JDIS, Hexploit Alliance, CSIUL, PolyCyber, RHUM). La compétition s'étend sur une semaine et est réalisée en ligne. Le but est donc d'obtenir le plus de points possibles avant la fin de la semaine en résolvant les défis pour soumettre les drapeaux qui sont dissimulés." theme="Édition 2026 : Les participant.es doivent inflitrer SelectStar Industries, une mégacorporation qui contrôle le monde. Les clubs concepteurs ont mis en place les défis qui permettront que l'inflitration se déroule correctement." personal="C'était ma première participation à United CTF et c'était intéressant comme formule. Plutôt que d'y consacrer toute mon attention comme avec les autres événements, j'y ai participé sporadiquement. Lorsque j'avais un peu de temps libre, j'ouvrais le site du CTF et je tentais d'accomplir quelques flags de plus pour quelques heures. Ma participation était donc plus casual que pour les autres événements mais c'était une super expérience avec un bon mélange de classiques et de défis inédits." primaryColor="#fdfdfd" secondaryColor="#262626"/>
        <EventCard title="JDIS Games 2026" general="JDIS Games est l'incontournable compétition interuniversitaire annuelle de programmation d'agents, conçue et organisée par le groupe étudiant JDIS (Jeux et défis informatiques de Sherbrooke) à l'Université de Sherbrooke. La compétition, qui dure sur une journée, demande aux participant.es d'optimiser le comportement de leur(s) agent(s) dans le sens d'un objectif spécifique, selon l'édition." theme="Édition 2026 : Short n' S.W.E.E.T! Cette édition sucrée envoie un groupe d'agents astronautes sur une planète afin de récolter les ingrédients qui s'y trouvent pour créer et vendre des desserts de qualité. Chaque agent doit donc avoir sa logique de déplacement et trouver le chemin adéquat pour se rendre à destination (que ce soit pour récolter une ressource, explorer, ou retourner au vaisseau), en prenant soin de contourner les obstacles infranchissables qui se trouvent sur son chemin. Les équipes peuvent aussi prendre le risque d'activer le mode PvP (Joueur contre joueur) pour des récompenses supplémentaires qui valent certainement la peine." personal="Mon coéquipier et moi avons immédiatemente placé notre attention sur le déplacement afin d'explorer la carte immédiatement et de déterminer l'emplacement d'autant de ressources que possible. Nous avons déterminé le chemin de l'arbre de connaissances que nous souhaitions développer rapidement pour aller récolter les bonnes ressources et permettre un effet de boule de neige afin d'accélérer notre progression dans la compétition. Nous avons trop voulu forcer la création d'un produit de valeur en particulier, ce qui a causé l'apparition d'un goulot d'étranglement qui a ralenti notre production. Nous avons pris beaucoup de plaisir à essayer quelques stratégies tout au long de la journée et avons aussi essayé le mode PvP pour le plaisir de s'opposer directement à d'autres équipes qui ont fait le même choix, ce qui s'est avéré périlleux. 12ème/48! J'y retournerai à coup sûr l'an prochain..." primaryColor="#81d8e6" secondaryColor="#dc7739" />
        <EventCard title="DCI Summer Camp 2026" general="DCI Summer Camp est une compétition universitaire en cybersécurité de type CTF (Capture The Flag) conçue par la DCI (Délégation des Compétitions en Informatique) à l'École de technologie supérieure, ce qui veut dire que des « drapeaux » sont dissimulés dans une infrastructure créée pour l'occasion de l'événement et qui peuvent être découverts à l'aide de techniques de piratage ou des connaissances dans divers domaines informatiques. Plusieurs domaines typiques sont par exemple le réseau, le web, la cryptographie, la stéganographie, le OSINT (Open-Source Intelligence), le PWN, les forensics, ainsi que plusieurs défis divers." theme="Édition 2026 : Les nanobots ont pris le contrôle du camp! Le chef de camp, Claude G.P.T a disparu et les solutions aux défis peuvent permettre de retrouver sa trace. Il faut donc les résoudre afin de comprendre ce qui se passe dans le camp et résoudre la situation avec les essaims de nanobots qui ont été déployés." personal="Pour une première édition, c'était vraiment un événement génial. Il y avait des défis intéressants dans toutes les catégories et beaucoup d'idées originales. La pièce maitresse était clairement le journal du camp, un journal physique qui contenait 20 flags à résoudre, avec des idées vraiment créatives, qui contrastaient avec des défis plus conventionnels de CTF. Nous avons passé beaucoup de temps sur l'OSINT avec succès et avons résolu pas mal de défis dans la plupart des catégories. J'espère pouvoir y retourner pour la deuxième édition l'an prochain!" primaryColor="#ee791a" secondaryColor="#3e4b25" />
        <EventCard title="Shacks UdeS 2025" general="Shacks UdeS est un hackaton conçu par des étudiants à l'Université de Sherbrooke où l'objectif est de concevoir un produit informatique (application, système embarqué, objet connecté, etc.) autour d'un thème qui est révélé au moment de l'événement. L'équipe de 4 étudiant.es a alors 2 jours pour créer leur produit ou une preuve de concept qu'iels pourront présenter à un jury au terme de la compétition, avec des récompenses à la clé pour les meilleures équipes." theme="Édition 2025 : Pour cette première édition du Shacks, le thème était la sécurité. Il fallait donc présenter un produit informatique qui avait un lien plus ou moins direct avec la sécurité ou la cybersécurité à la fin des deux jours." personal="Cette première édition était aussi ma première expérience de hackaton et c'était plaisant, avec une équipe composée de personnes que je connaissais peu, nous avons su créer une preuve de concept très rudimentaire de notre idée finale. Le produit était une application pour téléphone, en Kotlin, qui lisait les messages reçus sur le téléphone et leur attribuait un score de risque en fonction de différents facteurs, comme la source, la nature du message elle-même, ainsi que des mots clés souvent repérés, tout ça pour prévenir les attaques et les arnaques dont tout le monde peut être victime par son téléphone. L'idée finale comprenait aussi la transcription en temps réel des appels reçus pour envoyer une alerte en cas de détection probable d'arnaque. J'y retournerai avec plaisir avec mes ami.es. (L'édition 2026 a été annulée, ce sera pour 2027)" primaryColor="#3e601b" secondaryColor="#c07616" />
      </div>
      <footer className="foot">
        <p>© {new Date().getFullYear()} JF Larouche Portfolio</p>
      </footer>
    </div>
  );
}

export default App;
