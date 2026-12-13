import { Box, Typography } from "@mui/joy";
import { Dispatch, SetStateAction } from "react";

export default function LanguageButton({
  lang,
  setLang,
}: {
  lang: string;
  setLang: Dispatch<SetStateAction<string>>;
}) {
  const style = {
    display: "flex",
    mt: 4,
  };

  const selected = {
    color: "#9339b6",
    fontSize: 24,
  };

  const middle = {
    fontSize: 24,
    ml: 1,
    mr: 1,
  };

  const unselected = {
    color: "#aaaaaa",
    fontSize: 24,
  };

  const setLanguage = (language: string) => {
    setLang(language);
    localStorage.setItem("lang", language);
  };

  return (
    <Box sx={style}>
      <Typography
        sx={lang === "fr" ? selected : unselected}
        onClick={() => {
          setLanguage("fr");
        }}
      >
        FR
      </Typography>
      <Typography sx={middle}>|</Typography>
      <Typography
        sx={lang === "en" ? selected : unselected}
        onClick={() => {
          setLanguage("en");
        }}
      >
        EN
      </Typography>
    </Box>
  );
}
