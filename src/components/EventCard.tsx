import { Card, CardContent, Typography, Box } from "@mui/joy";
import EventModal from "./EventModal";
import { useState } from "react";

export default function EventCard({
  title,
  general,
  theme,
  personal,
  primaryColor,
  secondaryColor,
}: {
  title: string;
  general: string;
  theme: string;
  personal: string;
  primaryColor: string;
  secondaryColor: string;
}) {
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);

  const handleClose = () => setOpen(false);

  return (
    <Box sx={{ m: 2, width: "90%", display: "flex", justifyContent: "center" }}>
      <Card
        component="button"
        variant="outlined"
        sx={{
          width: "100%",
          height: 80,
          display: "flex",
          flexDirection: "row",
          overflow: "hidden",
          backgroundColor: primaryColor,
          borderColor: secondaryColor,
          borderWidth: 3,
          textDecoration: "none",
        }}
        onClick={handleOpen}
      >
        <CardContent
          sx={{
            flex: 1,
            p: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography level="h2" textColor={secondaryColor}>
            {title}
          </Typography>
        </CardContent>
      </Card>
      <EventModal
        open={open}
        handleClose={handleClose}
        primaryColor={primaryColor}
        secondaryColor={secondaryColor}
        title={title}
        general={general}
        theme={theme}
        personal={personal}
      />
    </Box>
  );
}
