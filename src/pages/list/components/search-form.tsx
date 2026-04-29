import React from "react";
import { TextField, Button, Box, Stack, Typography } from "@mui/material";
import { useDebounce } from "@/common/useDebounce";
import { OrgContext } from "@/core/org-context";

interface Props {
  onSearch: (value: string) => void;
  initialValue: string;
}

export const SearchForm: React.FC<Props> = ({ onSearch, initialValue }) => {
  const { source } = React.useContext(OrgContext)!;
  const [filter, setFilter] = React.useState(initialValue);

  const debouncedFilter = useDebounce(filter, 500);

  const suggestions: Record<string, string[]> = {
    github: ["lemoncode", "google", "facebook", "netflix", "microsoft"],
    dogbreeds: ["collie", "retriever", "beagle", "pug", "husky"],
    scryfall: [
      "t:creature",
      "t:artifact",
      "t:land",
      "t:planeswalker",
      "t:instant",
    ],
  };

  const currentSuggestions = suggestions[source] || [];

  React.useEffect(() => {
    onSearch(debouncedFilter);
  }, [debouncedFilter]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSearch(filter);
  };

  const getPlaceholder = () => {
    switch (source) {
      case "beers":
        return "Categorías: ale, stout, red-ale, port, blonde...";
      case "github":
        return "Escribe una organización (ej: facebook)...";
      case "pokemon":
        return "Busca un pokemon por nombre o ID...";
      default:
        return "Buscar...";
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 4 }}>
      <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
        <TextField
          label="Buscar organización o personaje"
          variant="outlined"
          size="small"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder={getPlaceholder()}
          fullWidth
        />
        <Button type="submit" variant="contained" color="primary">
          Buscar
        </Button>
      </Stack>

      <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
        <Typography
          variant="caption"
          sx={{ display: "block", width: "100%", mb: 0.5 }}
        >
          Sugerencias para {source}:
        </Typography>
        {currentSuggestions.map((item) => (
          <Button
            key={item}
            variant="outlined"
            size="small"
            onClick={() => setFilter(item)}
            sx={{ textTransform: "none" }}
          >
            {item}
          </Button>
        ))}
      </Box>
    </Box>
  );
};
