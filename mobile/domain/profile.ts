export interface ProfileFormInput {
  name: string;
  currentName: string;
  username: string;
  avatarUrl: string;
  currentAvatarUrl?: string;
}

/**
 * Monta a atualização do perfil enviando só o que o usuário mudou. Um campo
 * de avatar vazio significa "não mexer": o avatar definido em outro aparelho
 * (por exemplo, na Web) nunca é apagado por salvar o nome no celular.
 */
export function buildProfileUpdate(input: ProfileFormInput): {
  displayName: string;
  username: string;
  avatarUrl?: string;
} {
  const avatar = input.avatarUrl.trim();
  const avatarChanged = avatar !== "" && avatar !== (input.currentAvatarUrl ?? "").trim();
  return {
    displayName: input.name || input.currentName,
    username: input.username,
    ...(avatarChanged ? { avatarUrl: avatar } : {})
  };
}
