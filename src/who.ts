/** The logged-in Steam account id, or null before anyone signs in. */
export function who(): number | null {
  const u = (window as any).App?.m_CurrentUser;
  return u ? Number(BigInt(u.strSteamID) - 76561197960265728n) : null;
}
