import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActionArea,
  Box,
} from "@mui/material";
import { Link, generatePath } from "react-router-dom";
import { switchRoutes } from "@/core/router/routes";
import { Member } from "../list.vm";

export const ListRow: React.FC<{ member: Member; source: string }> = ({
  member,
  source,
}) => (
  <Card
    sx={{
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      borderRadius: 2,
      transition: "transform 0.2s, box-shadow 0.2s",
      "&:hover": {
        transform: "translateY(-4px)",
        boxShadow: 4,
      },
    }}
  >
    <CardActionArea
      component={Link}
      to={generatePath(switchRoutes.detail, { source, id: member.id })}
      sx={{
        flexGrow: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
      }}
    >
      {/* Contenedor de imagen para controlar el aspecto sin deformar */}
      <Box
        sx={{
          width: "100%",
          height: 180,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          bgcolor: "#f5f5f5",
          p: 1,
        }}
      >
        <CardMedia
          component="img"
          sx={{
            maxHeight: "100%",
            maxWidth: "100%",
            width: "auto",
            height: "auto",
            objectFit: "contain",
          }}
          image={member.avatar || "https://cards.scryfall.io/back.png"}
          alt={member.name}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 2 }}>
        <Typography
          variant="h6"
          noWrap
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            fontWeight: "bold",
            fontSize: "1rem",
          }}
        >
          {member.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          ID: {member.id}
        </Typography>

        {member.company && (
          <Typography
            variant="caption"
            color="text.secondary"
            noWrap
            component="span"
            sx={{ display: "block", mt: 0.5 }}
          >
            {member.company}
          </Typography>
        )}
      </CardContent>
    </CardActionArea>
  </Card>
);
