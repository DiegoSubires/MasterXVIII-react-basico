import React from "react";
import {
  Grid,
  Button,
  Pagination,
  Box,
  Typography,
  CircularProgress,
} from "@mui/material";

import { SearchForm, ListRow, FilterForm } from "./components";
import { useMemberList } from "./use-member-list.hook";
import { SourceNavigation } from "./components/source-navigation";

export const ListPage: React.FC = () => {
  const {
    members,
    loading,
    error,
    page,
    setPage,
    totalPages,
    source,
    organization,
    handleSourceChange,
    handleSearch,
    handleFilterChange,
    loadData,
    handleReset,
  } = useMemberList();

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const isNotFound = !loading && !error && members.length === 0;

  return (
    <Box sx={{ p: 2 }}>
      <SourceNavigation currentSource={source} onChange={handleSourceChange} />

      <Box sx={{ my: 3 }}>
        <SearchForm
          key={source}
          onSearch={handleSearch}
          initialValue={organization}
        />
        <FilterForm onFilterChange={handleFilterChange} />
      </Box>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", my: 10 }}>
          <CircularProgress />
        </Box>
      ) : error || isNotFound ? (
        <Box sx={{ textAlign: "center", py: 10 }}>
          <Typography variant="h6" color="textSecondary">
            {error || "No se han encontrado resultados"}
          </Typography>
          <Button variant="contained" onClick={handleReset} sx={{ mt: 2 }}>
            Volver a Lemoncode
          </Button>
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {(members || []).map((member) => (
              <Grid key={member.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <ListRow member={member} source={source} />
              </Grid>
            ))}
          </Grid>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(_, p) => setPage(p)}
            />
          </Box>
        </>
      )}
    </Box>
  );
};
