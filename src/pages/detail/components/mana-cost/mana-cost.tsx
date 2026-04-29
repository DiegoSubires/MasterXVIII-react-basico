import React from "react";
import classes from "./mana-cost.module.scss";

interface Props {
  cost?: string;
}

export const ManaCost: React.FC<Props> = ({ cost }) => {
  if (!cost) return null;
  const symbols = cost.match(/{([^}]+)}/g) || [];
  return (
    <>
      {symbols.map((s, i) => (
        <img
          key={i}
          src={`https://svgs.scryfall.io/card-symbols/${s.replace(/{|}/g, "")}.svg`}
          className={classes.manaSymbol}
          alt="mana"
        />
      ))}
    </>
  );
};
