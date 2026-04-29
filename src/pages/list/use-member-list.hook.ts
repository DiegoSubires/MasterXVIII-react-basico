import React from "react";
import { Member } from "./list.vm";
import { ApiSource, OrgContext } from "@/core/org-context";
import {
  getGithubMembers,
  getRickMortyCharacters,
  getPokemons,
  getBeers,
  getDogBreeds,
  getScryfallCards,
} from "./api";
import { mapGithubMemberToVM, mapRickMortyCharacterToVM } from "./list.mapper";

export const useMemberList = () => {
  const context = React.useContext(OrgContext);

  if (!context) {
    throw new Error("useMemberList debe usarse dentro de un OrgProvider");
  }

  const { organization, source, setSource, setOrganization } = context;

  const [members, setMembers] = React.useState<Member[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [page, setPage] = React.useState(1);
  const [totalPages, setTotalPages] = React.useState(1);
  const [filterValues, setFilterValues] = React.useState({
    text: "",
    field: "name" as "name" | "id",
  });

  const loadData = React.useCallback(() => {
    const searchTerm = filterValues.text || organization;

    const apiCall: Record<string, () => Promise<any>> = {
      github: () => getGithubMembers(organization, page),
      rickmorty: () => getRickMortyCharacters(searchTerm, page),
      pokemon: () => getPokemons(searchTerm, page),
      beers: () => getBeers(searchTerm, page),
      dogbreeds: () => getDogBreeds(searchTerm, page),
      scryfall: () => getScryfallCards(searchTerm, page),
    };

    setLoading(true);
    setError(null);

    apiCall[source]()
      .then((res) => {
        if (source === "github") {
          setMembers(res.map(mapGithubMemberToVM));
          setTotalPages(1);
        } else {
          const rawItems = res.items || [];
          setTotalPages(res.totalPages || 1);

          if (source === "rickmorty") {
            setMembers(rawItems.map(mapRickMortyCharacterToVM));
          } else if (source === "pokemon") {
            setMembers(
              rawItems.map((p: any) => {
                const id = p.url.split("/").filter(Boolean).pop();
                return {
                  id,
                  name: p.name,
                  avatar: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
                  company: "Pokémon",
                };
              }),
            );
          } else if (source === "beers") {
            const rawBeers = res.items || [];
            setTotalPages(res.totalPages || 1);

            setMembers(
              rawBeers.map((b: any) => ({
                id: b.id.toString(),
                name: b.name,
                avatar:
                  b.image || "https://img.icons8.com/color/140/beer-bottle.png",
                company: b.price,
              })),
            );
          } else if (source === "dogbreeds") {
            setMembers(
              rawItems.map((dog: any) => ({
                id: dog.id.toString(),
                name: dog.name,
                avatar: dog.image?.url
                  ? dog.image.url
                  : `https://cdn2.thedogapi.com/images/${dog.reference_image_id}.jpg`,
              })),
            );
          } else if (source === "scryfall") {
            setMembers(
              rawItems.map((card: any) => ({
                id: card.id,
                name: card.name,
                avatar:
                  card.image_uris?.normal ||
                  "https://cards.scryfall.io/back.png",
                company: card.type_line,
              })),
            );
          }
        }
      })
      .catch((err) => {
        console.error("Error cargando API:", err);
        setError("Error al cargar los datos");
        setMembers([]);
      })
      .finally(() => setLoading(false));
  }, [organization, source, page, filterValues.text]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSearch = (val: string) => {
    setOrganization(val);
    setPage(1);
  };

  const handleFilterChange = (text: string, field: "name" | "id") => {
    setFilterValues({ text, field });
    setPage(1);
  };

  const handleSourceChange = (s: ApiSource) => {
    setSource(s);
    setPage(1);

    setFilterValues({ text: "", field: "name" });

    const defaults: Record<string, string> = {
      github: "lemoncode",
      beers: "ale",
      rickmorty: "",
      pokemon: "",
      dogbreeds: "collie",
      scryfall: "t:creature",
    };
    setOrganization(defaults[s] || "");
  };

  const handleReset = () => {
    setSource("github");
    setOrganization("lemoncode");
    setPage(1);
    setFilterValues({ text: "", field: "name" });
  };

  return {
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
    filterValues,
  };
};
