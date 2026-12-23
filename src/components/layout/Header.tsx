import { profile } from "@/data/profile";
import { getVisibleSections } from "@/lib/sections";
import { HeaderBar } from "./HeaderBar";

export function Header() {
  return (
    <HeaderBar
      sections={getVisibleSections()}
      initials={profile.initials}
      social={{
        github: profile.github.url,
        linkedin: profile.linkedin.url,
        email: profile.email,
      }}
    />
  );
}
