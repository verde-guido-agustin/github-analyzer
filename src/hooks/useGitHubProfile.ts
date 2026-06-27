import { useState } from "react";
import type { GitHubUser, GitHubRepo, LanguageStat } from "../types/github";
import { fetchUser, fetchRepos } from "../services/github";
import { calcLanguageStats } from "../utils/github";

interface GitHubProfile {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  languages: LanguageStat[];
  loading: boolean;
  error: string | null;
  search: (username: string) => void;
}

export function useGitHubProfile(): GitHubProfile {
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [languages, setLanguages] = useState<LanguageStat[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const search = async (username: string) => {
    if (!username.trim()) return;

    try {
      setLoading(true);
      setError(null);
      setUser(null);
      setRepos([]);
      setLanguages([]);

      // Trae usuario y repos en paralelo
      const [userData, reposData] = await Promise.all([
        fetchUser(username),
        fetchRepos(username),
      ]);

      setUser(userData);
      setRepos(reposData);
      setLanguages(calcLanguageStats(reposData));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Error desconocido");
    } finally {
      setLoading(false);
    }
  };

  return { user, repos, languages, loading, error, search };
}