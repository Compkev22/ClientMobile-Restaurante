export function decodeJwtPayload(token) {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
}

export function getTokenUserId(token) {
  const payload = decodeJwtPayload(token);
  if (!payload) return null;
  return payload.sub || payload.id || payload.uid || null;
}

export function normalizeAuthUser(user, token) {
  const id = getTokenUserId(token);
  return {
    id: id || user?.id || user?.Id || null,
    name: user?.userName || user?.UserName || user?.name || '',
    surname: user?.userSurname || user?.UserSurname || user?.surname || '',
    username: user?.systemUsername || user?.SystemUsername || user?.username || '',
    email: user?.userEmail || user?.UserEmail || user?.email || '',
    role: user?.role || user?.Role || '',
    status: user?.userStatus || user?.UserStatus || '',
    isEmailVerified: user?.isEmailVerified ?? user?.IsEmailVerified ?? false,
    profilePicture: user?.profilePicture || user?.ProfilePicture || '',
    phone: user?.phone || user?.Phone || '',
    branchId: user?.branchId || user?.BranchId || null,
  };
}
