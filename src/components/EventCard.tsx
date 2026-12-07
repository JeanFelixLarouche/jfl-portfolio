import { Card, CardContent, Typography, Box, AspectRatio } from "@mui/joy";

export default function EventCard({
  title,
  primaryColor,
  secondaryColor,
}: {
  title: string;
  primaryColor: string;
  secondaryColor: string;
}) {
  return (
    <Box sx={{ m: 4, width: "90%", height: 40, display: "flex", justifyContent: "center" }}>
      <Card
        component="div" 
        variant="outlined"
        sx={{
          width: "100%",
          height: 40,
          display: "flex",
          flexDirection: "row",
          overflow: "hidden",
          backgroundColor: primaryColor,
          borderColor: secondaryColor,
          borderWidth: 3,
          textDecoration: "none",
        }}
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
          <Typography level="h2" textColor={secondaryColor}>{title}</Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
