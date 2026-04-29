export interface MemberDetail {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  login?: string;
  company?: string;
  manaCost?: string;
  stats?: string;
  price?: string;
  rating?: string;
}

export interface MemberDetail {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  login?: string;
  company?: string;
  title?: string;
  extraInfo?: {
    label: string;
    value: string;
    icon: string;
    color?:
      | "default"
      | "primary"
      | "secondary"
      | "error"
      | "info"
      | "success"
      | "warning";
  }[];
  manaCost?: string;
}

export const createEmptyMemberDetail = (): MemberDetail => ({
  id: "",
  login: "",
  avatar: "",
  name: "",
  company: "",
  bio: "",
});

export const mapToGenericDetail = (
  name: string,
  image: string,
  bio: string,
): MemberDetail => ({
  id: "",
  name: name || "Unknown",
  avatar: image || "",
  bio: bio || "",
});
