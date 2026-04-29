// components/source-navigation.tsx
import { Box, Button } from "@mui/material";
import { ApiSource } from "@/core/org-context";

interface Props {
  currentSource: ApiSource;
  onChange: (source: ApiSource) => void;
}

export const SourceNavigation: React.FC<Props> = ({
  currentSource,
  onChange,
}) => (
  <Box sx={{ mb: 3, display: "flex", gap: 2 }}>
    <Button
      variant={currentSource === "github" ? "contained" : "outlined"}
      onClick={() => onChange("github")}
    >
      Github
    </Button>
    <Button
      variant={currentSource === "rickmorty" ? "contained" : "outlined"}
      onClick={() => onChange("rickmorty")}
    >
      Rick & Morty
    </Button>
    <Button
      variant={currentSource === "pokemon" ? "contained" : "outlined"}
      onClick={() => onChange("pokemon")}
    >
      Pokemon
    </Button>
    <Button
      variant={currentSource === "beers" ? "contained" : "outlined"}
      onClick={() => onChange("beers")}
    >
      Beers
    </Button>
    <Button
      variant={currentSource === "dogbreeds" ? "contained" : "outlined"}
      onClick={() => onChange("dogbreeds")}
    >
      Dogs
    </Button>
    <Button
      variant={currentSource === "scryfall" ? "contained" : "outlined"}
      onClick={() => onChange("scryfall")}
    >
      Magic Cards
    </Button>
  </Box>
);
