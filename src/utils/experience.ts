import type { Experience } from "@/resources";

export type CompanyGroup = {
  company: string;
  location?: string;
  // From the start of the earliest role to the end of the latest.
  timeframe: string;
  // Newest first, as in the content file.
  roles: Experience[];
};

// Consecutive roles at the same company become one entry.
export function groupByCompany(experiences: Experience[]): CompanyGroup[] {
  const groups: CompanyGroup[] = [];

  for (const experience of experiences) {
    const last = groups.at(-1);
    if (last && last.company === experience.company) {
      last.roles.push(experience);
    } else {
      groups.push({
        company: experience.company,
        location: experience.location,
        timeframe: experience.timeframe,
        roles: [experience],
      });
    }
  }

  for (const group of groups) {
    const [, end] = group.roles[0].timeframe.split(" – ");
    const [start] = group.roles[group.roles.length - 1].timeframe.split(" – ");
    group.timeframe = end ? `${start} – ${end}` : start;
  }

  return groups;
}
