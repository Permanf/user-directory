import { useEffect, useState } from 'react'
import { fetchUsersPage } from '../api/users'
import { UserCard } from '../components/UserCard'
import type { UsersListResponse } from '../types/user'

const PAGE_SIZE = 10
const SEARCH_DEBOUNCE_MS = 400

export function UserCatalog() {
  const [searchInput, setSearchInput] = useState('')
  const [debouncedQuery, setDebouncedQuery] = useState('')
  const [page, setPage] = useState(0)
  const [retryNonce, setRetryNonce] = useState(0)
  const [data, setData] = useState<UsersListResponse | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const next = searchInput.trim()
    if (next === debouncedQuery) return
    const t = window.setTimeout(() => {
      setDebouncedQuery(next)
      setPage(0)
    }, SEARCH_DEBOUNCE_MS)
    return () => window.clearTimeout(t)
  }, [searchInput, debouncedQuery])

  useEffect(() => {
    let alive = true
    ;(async () => {
      setLoading(true)
      setError(null)
      try {
        const result = await fetchUsersPage({
          query: debouncedQuery,
          limit: PAGE_SIZE,
          skip: page * PAGE_SIZE,
        })
        if (!alive) return
        setData(result)
      } catch (e) {
        if (!alive) return
        setData(null)
        setError(
          e instanceof Error ? e.message : 'Не удалось загрузить данные',
        )
      } finally {
        if (alive) setLoading(false)
      }
    })()
    return () => {
      alive = false
    }
  }, [debouncedQuery, page, retryNonce])

  const total = data?.total ?? 0
  const users = data?.users ?? []
  const skip = data?.skip ?? 0
  const rangeFrom = total === 0 ? 0 : skip + 1
  const rangeTo = skip + users.length
  const hasPrev = page > 0
  const hasNext = skip + users.length < total

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-12">
      <header className="mb-8 text-center sm:mb-10 sm:text-left">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-50">
          Каталог пользователей
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Данные: DummyJSON · без авторизации
        </p>
      </header>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="w-full sm:max-w-md">
          <label
            htmlFor="user-search"
            className="mb-1.5 block text-left text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Поиск по имени
          </label>
          <input
            id="user-search"
            type="search"
            autoComplete="off"
            placeholder="Например, Emily"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
          {loading && (
            <span className="inline-flex items-center gap-2">
              <span
                className="size-4 animate-spin rounded-full border-2 border-slate-300 border-t-violet-600 dark:border-slate-600 dark:border-t-violet-400"
                aria-hidden
              />
              Загрузка…
            </span>
          )}
        </div>
      </div>

      {error && (
        <div
          className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-left text-sm text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200"
          role="alert"
        >
          <p>{error}</p>
          <button
            type="button"
            onClick={() => setRetryNonce((n) => n + 1)}
            className="mt-3 rounded-md bg-red-700 px-3 py-1.5 text-white hover:bg-red-800 dark:bg-red-600 dark:hover:bg-red-500"
          >
            Повторить
          </button>
        </div>
      )}

      {!loading && !error && users.length === 0 && (
        <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50/80 py-12 text-center text-slate-600 dark:border-slate-600 dark:bg-slate-900/50 dark:text-slate-400">
          Ничего не найдено. Попробуйте изменить запрос.
        </p>
      )}

      {users.length > 0 && (
        <>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((user) => (
              <li key={user.id}>
                <UserCard user={user} />
              </li>
            ))}
          </ul>

          <nav
            className="mt-8 flex flex-col items-stretch gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-700"
            aria-label="Пагинация"
          >
            <p className="text-center text-sm text-slate-600 sm:text-left dark:text-slate-400">
              Показано{' '}
              <span className="font-medium text-slate-900 dark:text-slate-200">
                {rangeFrom}–{rangeTo}
              </span>{' '}
              из <span className="font-medium">{total}</span>
            </p>
            <div className="flex justify-center gap-2 sm:justify-end">
              <button
                type="button"
                disabled={!hasPrev || loading}
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 disabled:cursor-not-allowed disabled:opacity-50 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Назад
              </button>
              <button
                type="button"
                disabled={!hasNext || loading}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 disabled:cursor-not-allowed disabled:opacity-50 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Вперёд
              </button>
            </div>
          </nav>
        </>
      )}
    </div>
  )
}
