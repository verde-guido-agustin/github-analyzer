import { useState } from "react";
import { useGitHubProfile } from "./hooks/useGitHubProfile";
import { UserCard } from "./components/UserCard";
import { LanguageChart } from "./components/LanguageChart";
import { RepoList } from "./components/RepoList";

function App() {
  const { user, repos, languages, loading, error, search } = useGitHubProfile();
  const [input, setInput] = useState("");

  const handleSearch = () => search(input);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: "2rem", fontFamily: "sans-serif" }}>
      <h1 style={{ fontSize: 22, fontWeight: 600, marginBottom: 20 }}>GitHub Analyzer</h1>

      <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
        <input
          type="text"
          placeholder="Usuario de GitHub..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          style={{ flex: 1, padding: "8px 14px", fontSize: 14, border: "1px solid #e5e5e5", borderRadius: 8, outline: "none" }}
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          style={{ padding: "8px 20px", fontSize: 14, fontWeight: 500, background: "#1a1a1a", color: "#fff", border: "none", borderRadius: 8, cursor: "pointer" }}
        >
          {loading ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {error && <p style={{ color: "#dc2626", fontSize: 14 }}>{error}</p>}

      {user && (
        <>
          <UserCard user={user} />
          <LanguageChart languages={languages} />
          <RepoList repos={repos} />
        </>
      )}
    </div>
  );
}

export default App;