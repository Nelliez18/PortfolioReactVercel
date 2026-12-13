const GITHUB_API_URL =
  "https://api.github.com/users/Nelliez18/repos?sort=updated&direction=desc&per_page=6"

export interface GitHubRepository {
  id: number
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  updated_at: string
  fork: boolean
}

export async function getGitHubRepositories(signal?: AbortSignal) {
  const response = await fetch(GITHUB_API_URL, {
    headers: { Accept: "application/vnd.github+json" },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Não foi possível carregar os repositórios (${response.status}).`)
  }

  const repositories = (await response.json()) as GitHubRepository[]
  return repositories.filter((repository) => !repository.fork)
}
