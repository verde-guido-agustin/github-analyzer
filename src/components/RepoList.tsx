import type { GitHubRepo } from "../types/github";

interface RepoListProps {
  repos: GitHubRepo[];
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Java: "#b07219",
  CSS: "#563d7c",
  HTML: "#e34c26",
  "C#": "#178600",
  Go: "#00ADD8",
};

export function RepoList({ repos }: RepoListProps) {
  const sorted = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, 6);

  return (
    <div>
      <h3 style={{ fontSize: 15, fontWeight: 600, margin: "0 0 12px" }}>
        Repositorios destacados
      </h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 12 }}>
        {sorted.map((repo) => (
          <a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noreferrer"
            style={{ textDecoration: "none" }}
          >
            <div
              style={{
                background: "#fafafa", border: "1px solid #eee",
                borderRadius: 10, padding: "1rem",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#aaa")}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#eee")}
            >
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1a1a1a", marginBottom: 4 }}>
                {repo.name}
              </div>
              {repo.description && (
                <p style={{ fontSize: 13, color: "#666", margin: "0 0 10px", lineHeight: 1.4 }}>
                  {repo.description}
                </p>
              )}
              <div style={{ display: "flex", gap: 12, fontSize: 12, color: "#888" }}>
                {repo.language && (
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    <span style={{
                      width: 10, height: 10, borderRadius: "50%",
                      background: LANG_COLORS[repo.language] ?? "#888",
                      display: "inline-block",
                    }} />
                    {repo.language}
                  </span>
                )}
                <span>⭐ {repo.stargazers_count}</span>
                <span>🍴 {repo.forks_count}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}