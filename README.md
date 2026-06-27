# GitHub Analyzer

Herramienta para analizar perfiles de GitHub: repos destacados, lenguajes más usados y estadísticas del usuario.

## Demo
[github-analyzer-guido-verde.vercel.app](https://github-analyzer-guido-verde.vercel.app)

## Features
- Búsqueda por nombre de usuario
- Perfil con avatar, bio, seguidores y fecha de ingreso
- Gráfico de lenguajes más usados (calculado desde los repos)
- Cards de repositorios destacados ordenados por estrellas
- Soporte para Enter al buscar

## Stack
- React + TypeScript
- Recharts para el gráfico de lenguajes
- GitHub API (pública, sin API key)
- Vite
- Deploy en Vercel

## Correr localmente
```bash
git clone https://github.com/verde-guido-agustin/github-analyzer
cd github-analyzer
npm install
npm run dev
```