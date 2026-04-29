import React from "react";
import {
  Dialog,
  DialogContent,
  Box,
  IconButton,
  Backdrop,
} from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  altText?: string;
}

export const ImageZoomDialog: React.FC<Props> = ({
  isOpen,
  onClose,
  imageSrc,
  altText,
}) => {
  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            backgroundColor: "transparent",
            boxShadow: "none",
            overflow: "visible",
            display: "flex",
            justifyContent: "center",
          },
        },
      }}
      slots={{
        backdrop: (props) => (
          <Backdrop
            {...props}
            sx={{
              backgroundColor: "rgba(50, 50, 50, 0.85)", // Fondo gris oscuro
              backdropFilter: "blur(8px)", // Desenfoque
            }}
          />
        ),
      }}
    >
      <Box sx={{ position: "relative", width: "fit-content" }}>
        <IconButton
          onClick={onClose}
          sx={{
            position: "absolute",
            top: -45,
            right: { xs: 0, md: -45 },
            color: "white",
            bgcolor: "rgba(255, 255, 255, 0.1)",
            "&:hover": { bgcolor: "rgba(255, 255, 255, 0.2)" },
          }}
        >
          <CloseIcon fontSize="large" />
        </IconButton>

        <DialogContent sx={{ p: 0, display: "flex", justifyContent: "center" }}>
          <Box
            component="img"
            src={imageSrc}
            alt={altText || "Zoom image"}
            sx={{
              display: "block",
              width: "auto",
              height: "auto",
              // Forzamos un tamaño mínimo relativo al viewport para que el zoom sea real
              minWidth: { xs: "85vw", md: "50vw" },
              maxWidth: "95vw",
              maxHeight: "85vh",
              objectFit: "contain",
              borderRadius: 2,
              filter: "drop-shadow(0px 10px 30px rgba(0,0,0,0.5))",
            }}
          />
        </DialogContent>
      </Box>
    </Dialog>
  );
};
