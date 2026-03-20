import { useState } from 'react'
import type { User } from '../types/user'

type UserCardProps = {
  user: User
}

export function UserCard({ user }: UserCardProps) {
  const [imgError, setImgError] = useState(false)
  const fullName = `${user.firstName} ${user.lastName}`.trim()
  const initials =
    `${user.firstName?.[0] ?? ''}${user.lastName?.[0] ?? ''}`.toUpperCase() ||
    '?'

  return (
    <article className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-slate-700 dark:bg-slate-900">
      <div className="shrink-0">
        {!imgError ? (
          <img
            src={user.image}
            alt={fullName}
            width={64}
            height={64}
            loading="lazy"
            className="size-16 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-700"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="flex size-16 items-center justify-center rounded-full bg-slate-200 text-sm font-semibold text-slate-600 dark:bg-slate-700 dark:text-slate-200"
            aria-hidden
          >
            {initials}
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1 text-left">
        <h2 className="truncate text-base font-semibold text-slate-900 dark:text-slate-50">
          {fullName}
        </h2>
        <p className="mt-0.5 truncate text-sm text-slate-600 dark:text-slate-400">
          {user.email}
        </p>
        <p className="mt-2 text-xs text-slate-500 dark:text-slate-500">
          @{user.username}
          {user.jobTitle ? ` · ${user.jobTitle}` : ''}
          {user.city ? ` · ${user.city}` : ''}
        </p>
      </div>
    </article>
  )
}
