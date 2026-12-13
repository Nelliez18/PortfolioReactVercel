import { useCallback, useEffect, useState } from "react"
import {
  getGitHubRepositories,
  type GitHubRepository,
} from "../services/api"

export default function useGitHubRepositories() {
  const [repositories, setRepositories] = useState<GitHubRepository[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [request, setRequest] = useState(0)

  const retry = useCallback(() => setRequest((value) => value + 1), [])

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)

    getGitHubRepositories(controller.signal)
      .then(setRepositories)
      .catch((reason: unknown) => {
        if (reason instanceof DOMException && reason.name === "AbortError") return
        setError(
          reason instanceof Error
            ? reason.message
            : "Não foi possível carregar os repositórios.",
        )
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })

    return () => controller.abort()
  }, [request])

  return { repositories, loading, error, retry }
}
