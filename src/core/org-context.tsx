import React from "react";

export type ApiSource =
  | "github"
  | "rickmorty"
  | "pokemon"
  | "beers"
  | "dogbreeds"
  | "scryfall";

interface OrgContextModel {
  organization: string;
  setOrganization: (value: string) => void;
  source: ApiSource;
  setSource: (val: ApiSource) => void;
}

export const OrgContext = React.createContext<OrgContextModel | null>(null);

export const OrgProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [organization, setOrganization] = React.useState("lemoncode");
  const [source, setSource] = React.useState<ApiSource>("github");
  return (
    <OrgContext.Provider
      value={{ organization, setOrganization, source, setSource }}
    >
      {children}
    </OrgContext.Provider>
  );
};
