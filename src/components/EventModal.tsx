import { keyframes } from "@emotion/react";
import { Box, Modal, Typography } from "@mui/joy";

export default function EventModal({
  title,
  general,
  theme,
  personal,
  primaryColor,
  secondaryColor,
  open,
  handleClose
}: {
  title: string;
  general: string;
  theme: string;
  personal: string;
  primaryColor: string;
  secondaryColor: string;
  open: boolean;
  handleClose: () => void;
}) {
  
  const fadeUp = keyframes 
  `
    0% {
        opacity: 0;
        transform: translate(-50%, 20%) scale(0.95);
    }
    100% {
        opacity: 1;
        transform: translate(-50%, -50%) scale(1);
    }
  `

  const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: "50%",
    height: "50%",
    bgcolor: primaryColor,
    border: `2px solid ${secondaryColor}`,
    animation: `${fadeUp} 0.5s ease-out forwards`,
    overflow: "auto",
    display: "block",
    p: 4,
  };

  return (
    <Modal
    open={open}
    onClose={handleClose}
    >
      <Box sx={style}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between'}}>
            <Box></Box>
            <Typography level="h2" textAlign={"center"} textColor={secondaryColor}>{title}</Typography>
            <img alt="Button to close the modal" width={40} height={40} onClick={handleClose} src="../x.png"></img>
          </Box>
          <Typography id="modal-modal-description" textColor={secondaryColor} sx={{ mt: 2 }}>{general}</Typography>
          <Typography id="modal-modal-description" textColor={secondaryColor} sx={{ mt: 2 }}>{theme}</Typography>
          <Typography id="modal-modal-description" textColor={secondaryColor} sx={{ mt: 2 }}>{personal}</Typography>
      </Box>
    </Modal>
  )
}