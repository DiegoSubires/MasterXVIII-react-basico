import * as VM from "./detail.vm";

export const mapGithubDetailToVM = (data: any): VM.MemberDetail => ({
  id: data.id.toString(),
  login: data.login,
  name: data.name ?? data.login,
  avatar: data.avatar_url,
  company: data.company ?? "No company",
  bio: data.bio ?? "No bio available",
});

export const mapRickMortyDetailToVM = (data: any): VM.MemberDetail => ({
  id: data.id.toString(),
  login: data.status,
  name: data.name,
  avatar: data.image,
  company: data.origin?.name ?? "Unknown",
  bio: `Species: ${data.species} - Gender: ${data.gender}`,
});
