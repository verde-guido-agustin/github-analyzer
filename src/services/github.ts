import type { GitHubUser, GitHubRepo } from "../types/github";

const BASE_URL = "https://api.github.com";

export async function fetchUser(username: string): Promise<GitHubUser> {
  const res = await fetch(`${BASE_URL}/users/${username}`);

  if (res.status === 404) {
    throw new Error("Usuario no encontrado");
  }
  if (!res.ok) {
    throw new Error("Error al conectar con GitHub");
  }

  return res.json();
}

export async function fetchRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    `${BASE_URL}/users/${username}/repos?per_page=100&sort=updated`
  );

  if (!res.ok) {
    throw new Error("Error al obtener repositorios");
  }

  const repos: GitHubRepo[] = await res.json();

  // Filtramos forks porque no son proyectos propios
  return repos.filter((r) => !r.fork);
}