import * as VM from "./detail.vm";

export const fetchDetail = async (
  source: string,
  id: string,
): Promise<VM.MemberDetail> => {
  switch (source) {
    case "github": {
      const res = await fetch(`https://api.github.com/users/${id}`);
      const data = await res.json();
      return {
        id: data.id.toString(),
        name: data.name || data.login,
        avatar: data.avatar_url,
        title: "GitHub Contributor",
        bio: data.bio || "No bio available",
        extraInfo: [
          {
            label: "Followers",
            value: data.followers.toString(),
            icon: "Group",
            color: "primary",
          },
          {
            label: "Repos",
            value: data.public_repos.toString(),
            icon: "Source",
            color: "secondary",
          },
        ],
      };
    }

    case "pokemon": {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const data = await res.json();
      return {
        id: data.id.toString(),
        name: data.name.toUpperCase(),
        avatar: data.sprites.other["official-artwork"].front_default,
        title: "Pokémon Species",
        bio: `Base experience: ${data.base_experience}`,
        extraInfo: [
          {
            label: "Height",
            value: `${data.height / 10} m`,
            icon: "Height",
            color: "primary",
          },
          {
            label: "Weight",
            value: `${data.weight / 10} kg`,
            icon: "Scale",
            color: "secondary",
          },
        ],
      };
    }

    case "rickmorty": {
      const res = await fetch(
        `https://rickandmortyapi.com/api/character/${id}`,
      );
      const data = await res.json();
      return {
        id: data.id.toString(),
        name: data.name,
        avatar: data.image,
        title: `${data.status} - ${data.species}`,
        bio: `Origin: ${data.origin.name}`,
        extraInfo: [
          {
            label: "Gender",
            value: data.gender,
            icon: "Wc",
            color: data.gender === "Male" ? "info" : "secondary",
          },
          {
            label: "Status",
            value: data.status,
            icon: "MonitorHeart",
            color: data.status === "Alive" ? "success" : "error",
          },
        ],
      };
    }

    case "beers": {
      const res = await fetch(`https://api.sampleapis.com/beers/ale`);
      const allBeers = await res.json();
      const data = allBeers.find((b: any) => b.id.toString() === id);

      if (!data) throw new Error("Cerveza no encontrada");

      return {
        id: data.id.toString(),
        name: data.name,
        avatar: data.image,
        title: `Price: ${data.price}`,
        bio: `Rating: ${data.rating?.average?.toFixed(1) || "N/A"} stars`,
        extraInfo: [
          {
            label: "Reviews",
            value: data.rating?.reviews?.toString() || "0",
            icon: "Star",
            color: "warning",
          },
        ],
      };
    }

    case "scryfall": {
      const res = await fetch(`https://api.scryfall.com/cards/${id}`);
      const data = await res.json();
      return {
        id: data.id.toString(),
        name: data.name,
        avatar:
          data.image_uris?.normal || data.card_faces?.[0]?.image_uris?.normal,
        title: data.type_line,
        bio: data.oracle_text,
        manaCost: data.mana_cost,
        extraInfo: data.power
          ? [
              {
                label: "Attack",
                value: data.power,
                icon: "FitnessCenter",
                color: "error",
              },
              {
                label: "Defense",
                value: data.toughness,
                icon: "Shield",
                color: "info",
              },
            ]
          : [],
      };
    }

    case "dogbreeds": {
      const DOG_API_KEY =
        "live_E9xvK4e9GXJD3LBZe1du0s50FLAdpobzky3QI8W8mv1zyyoE8pulc72i397Rv8sU";

      const res = await fetch(`https://api.thedogapi.com/v1/breeds/${id}`, {
        headers: { "x-api-key": DOG_API_KEY },
      });

      if (!res.ok) throw new Error("Error al obtener el detalle del perro");

      const data = await res.json();

      return {
        id: data.id.toString(),
        name: data.name,
        avatar: data.image?.url
          ? data.image.url
          : data.reference_image_id
            ? `https://cdn2.thedogapi.com/images/${data.reference_image_id}.jpg`
            : "https://via.placeholder.com/400?text=No+Image",
        title: "Dog Breed",
        bio: `Temperament: ${data.temperament || "No temperament info available"}`,
        extraInfo: [
          {
            label: "Life Span",
            value: data.life_span,
            icon: "Star",
            color: "warning",
          },
          {
            label: "Weight",
            value: `${data.weight?.metric} kg`,
            icon: "Scale",
            color: "info",
          },
          {
            label: "Height",
            value: `${data.height?.metric} cm`,
            icon: "Height",
            color: "success",
          },
        ],
      };
    }

    default:
      throw new Error("Source not supported");
  }
};
