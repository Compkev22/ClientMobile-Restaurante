export function resolveExpiresAt(expiresIn, expiresAt) {
  if (expiresAt) {
    const ts = typeof expiresAt === 'number' ? expiresAt : new Date(expiresAt).getTime();
    if (ts > 1e12) return ts;
    return ts * 1000;
  }
  if (expiresIn) {
    return Date.now() + expiresIn * 1000;
  }
  return Date.now() + 3600 * 1000;
}
