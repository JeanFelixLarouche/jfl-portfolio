import { Card, CardContent, Typography, Box, AspectRatio } from "@mui/joy";

export default function ImageCard({
  title,
  imageUrl,
  color,
  link,
}: {
  title: string;
  imageUrl: string;
  color: string;
  link?: string;
}) {
  return (
    <Box sx={{ p: 3, width: "45%", height: "100%", display: "flex", justifyContent: "center" }}>
      <Card
        component={link ? "a" : "div"}
        href={link}
        target="_blank"
        variant="outlined"
        sx={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          backgroundColor: color,
          borderColor: "#222222",
          borderWidth: 3,
          textDecoration: "none",
        }}
      >
        <AspectRatio
          ratio="1"
          sx={{
            width: 120,
            minWidth: 120,
          }}
        >
          <img
            src={imageUrl}
            alt="Transparent icon"
            style={{
              objectFit: "contain",
              backgroundColor: color,
            }}
          />
        </AspectRatio>

        <CardContent
          sx={{
            display: {xs: "none", sm: "flex"},
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography sx={{ fontSize: 'clamp(1rem, 4vw, 3rem)', fontWeight: "bold" }}>
            {title}
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
