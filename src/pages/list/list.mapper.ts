import * as AM from "./api/list.api-model";
import * as VM from "./list.vm";

export const mapGithubMemberToVM = (data: AM.MemberGithub): VM.Member => ({
  id: data.login,
  name: data.login,
  avatar: data.avatar_url,
});

export const mapRickMortyCharacterToVM = (
  data: AM.CharacterRickMorty,
): VM.Member => ({
  id: data.id.toString(),
  name: data.name,
  avatar: data.image,
});
