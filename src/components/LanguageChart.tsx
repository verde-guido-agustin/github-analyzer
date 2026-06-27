import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import type { LanguageStat } from "../types/github";

const COLORS = ["#0f6e56", "#1a1a1a", "#2563eb", "#d97706", "#7c3aed", "#dc2626"];

interface LanguageChartProps {
  languages: LanguageStat[];
}

export function LanguageChart({ languages }: LanguageChartProps) {
  if (languages.length === 0) return null;

  return (
    <div style={{
      background: "#fafafa", border: "1px solid #eee",
      borderRadius: 12, padding: "1.25rem", marginBottom: 20,
    }}>
      <h3 style={{ fontSize: 15, fontWeight: 600, margin: "0 0 16px" }}>Lenguajes más usados</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={languages}
            dataKey="count"
            nameKey="language"
            cx="50%"
            cy="50%"
            outerRadius={80}
            label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
            labelLine={true}
          >
            {languages.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value, name) => [`${value} repos`, `${name}`]}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}