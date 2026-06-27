import type { GitHubRepo, LanguageStat } from "../types/github";

export function calcLanguageStats(repos: GitHubRepo[]): LanguageStat[] {
  // Contamos cuántos repos usan cada lenguaje
  const counts: Record<string, number> = {};

  for (const repo of repos) {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] ?? 0) + 1;
    }
  }

  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  // Convertimos a array, calculamos porcentaje y ordenamos de mayor a menor
  return Object.entries(counts)
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6); // Top 6 lenguajes
}