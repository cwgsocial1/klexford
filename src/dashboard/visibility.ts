export interface DirectoryProfile {
  id: string;
  display_name: string;
  active: boolean;
  email_verified: boolean;
  has_directory_name: boolean;
}

// Match list_team_experts() including PostgreSQL btrim's space-only default.
export function invalidName(value: string) {
  const name = value.replace(/^ +| +$/g, "");
  return !name || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(name);
}

export function blockers(profile: DirectoryProfile) {
  const reasons: string[] = [];
  if (!profile.active) reasons.push("Approval pending");
  if (!profile.email_verified) reasons.push("Email unverified");
  if (invalidName(profile.display_name)) reasons.push("Valid display name required");
  else if (!profile.has_directory_name) reasons.push("Public name unconfirmed");
  return reasons;
}
