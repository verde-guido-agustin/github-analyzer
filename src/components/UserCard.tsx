import type { GitHubUser } from "../types/github";

interface UserCardProps {
  user: GitHubUser;
}

export function UserCard({ user }: UserCardProps) {
  const memberSince = new Date(user.created_at).getFullYear();

  return (
    <div style={{
      display: "flex", gap: 20, alignItems: "flex-start",
      background: "#fafafa", border: "1px solid #eee",
      borderRadius: 12, padding: "1.5rem", marginBottom: 20,
    }}>
      <img
        src={user.avatar_url}
        alt={user.login}
        width={80}
        height={80}
        style={{ borderRadius: "50%", flexShrink: 0 }}
      />
      <div style={{ flex: 1 }}>
        <div style={{ marginBottom: 8 }}>
          <h2 style={{ fontSize: 20, fontWeight: 600, margin: "0 0 2px" }}>
            {user.name ?? user.login}
          </h2>
          <a
            href={user.html_url}
            target="_blank"
            rel="noreferrer"
            style={{ fontSize: 13, color: "#888", textDecoration: "none" }}
          >
            @{user.login}
          </a>
        </div>

        {user.bio && (
          <p style={{ fontSize: 14, color: "#555", margin: "0 0 12px", lineHeight: 1.5 }}>
            {user.bio}
          </p>
        )}

        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <Stat label="Repos" value={user.public_repos} />
          <Stat label="Seguidores" value={user.followers} />
          <Stat label="Siguiendo" value={user.following} />
          <Stat label="Miembro desde" value={memberSince} />
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div style={{ fontSize: 16, fontWeight: 600 }}>{value.toLocaleString()}</div>
      <div style={{ fontSize: 12, color: "#888" }}>{label}</div>
    </div>
  );
}