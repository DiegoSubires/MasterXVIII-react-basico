import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Container,
  Card,
  CardContent,
  CardMedia,
  CardActionArea,
  Typography,
  Button,
  Box,
  CircularProgress,
  Divider,
} from "@mui/material";
import { ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { Close as CloseIcon, ZoomIn as ZoomIcon } from "@mui/icons-material";
import * as VM from "./detail.vm";
import { fetchDetail } from "./detail.business";
import { InfoChips } from "./components/info-chips";
import { ManaCost } from "./components/mana-cost/mana-cost";
import { ImageZoomDialog } from "./components/image-zoom-dialog";

export const DetailPage: React.FC = () => {
  const { source, id } = useParams<{ source: string; id: string }>();
  const navigate = useNavigate();
  const [member, setMember] = React.useState<VM.MemberDetail>(
    VM.createEmptyMemberDetail(),
  );
  const [loading, setLoading] = React.useState(true);
  const [openZoom, setOpenZoom] = React.useState(false);

  React.useEffect(() => {
    if (source && id) {
      setLoading(true);
      fetchDetail(source, id)
        .then(setMember)
        .catch((error) => console.error("Error fetching detail:", error))
        .finally(() => setLoading(false));
    }
  }, [source, id]);

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4, mb: 4 }}>
      <Card elevation={3}>
        {member.avatar && (
          <Box sx={{ position: "relative" }}>
            <CardActionArea onClick={() => setOpenZoom(true)}>
              <CardMedia
                component="img"
                sx={{
                  height: 400,
                  objectFit: "contain",
                  bgcolor: "#f5f5f5",
                  pt: 2,
                  cursor: "zoom-in",
                }}
                image={member.avatar}
                alt={member.name}
              />
              <Box
                sx={{
                  position: "absolute",
                  bottom: 16,
                  right: 16,
                  bgcolor: "rgba(0,0,0,0.5)",
                  color: "white",
                  borderRadius: "50%",
                  p: 1,
                  display: "flex",
                }}
              >
                <ZoomIcon fontSize="small" />
              </Box>
            </CardActionArea>
          </Box>
        )}

        <CardContent>
          <Typography variant="overline" color="text.secondary">
            {source?.toUpperCase()} SOURCE
          </Typography>
          <Typography
            variant="h4"
            component="div"
            gutterBottom
            sx={{ fontWeight: "bold" }}
          >
            {member.name}
          </Typography>

          {/* Línea de Coste de Maná: Solo si existe el dato */}
          {member.manaCost && (
            <Box
              sx={{
                mb: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 1,
                borderRadius: 1,
                bgcolor: "rgba(0,0,0,0.03)",
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
                Coste de maná:
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <ManaCost cost={member.manaCost} />
              </Box>
            </Box>
          )}

          <Typography variant="subtitle1" color="primary" gutterBottom>
            {member.title}
          </Typography>

          <InfoChips info={member.extraInfo} />

          <Divider sx={{ my: 2 }} />

          <Typography
            variant="body1"
            color="text.primary"
            sx={{ whiteSpace: "pre-line", lineHeight: 1.6 }}
          >
            {member.bio || "No hay información adicional disponible."}
          </Typography>

          <Box
            sx={{
              mt: 4,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Button
              variant="contained"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate(-1)}
            >
              Volver
            </Button>
            <Typography variant="caption" color="text.secondary">
              ID: {id}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      <ImageZoomDialog
        isOpen={openZoom}
        onClose={() => setOpenZoom(false)}
        imageSrc={member.avatar}
        altText={member.name}
      />
    </Container>
  );
};
