import React from "react";
import { Box, TextField, MenuItem, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import { useDebounce } from "@/common/useDebounce";

interface Props {
  onFilterChange: (text: string, field: "name" | "id") => void;
}

export const FilterForm: React.FC<Props> = ({ onFilterChange }) => {
  const [filterText, setFilterText] = React.useState("");
  const [filterField, setFilterField] = React.useState<"name" | "id">("name");

  const debouncedFilterText = useDebounce(filterText, 500);

  React.useEffect(() => {
    onFilterChange(debouncedFilterText, filterField);
  }, [debouncedFilterText, filterField]);

  const handleChangeText = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilterText(e.target.value);
  };

  const handleChangeField = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilterField(e.target.value as "name" | "id");
  };

  return (
    <Box sx={{ display: "flex", gap: 2, mb: 3, mt: 2 }}>
      <TextField
        select
        label="Filtrar por"
        value={filterField}
        onChange={handleChangeField}
        sx={{ minWidth: 120 }}
        size="small"
      >
        <MenuItem value="name">Nombre</MenuItem>
        <MenuItem value="id">ID</MenuItem>
      </TextField>

      <TextField
        fullWidth
        size="small"
        placeholder={`Buscar ${filterField}...`}
        value={filterText}
        onChange={handleChangeText}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          },
        }}
      />
    </Box>
  );
};
