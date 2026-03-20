import type { User, UsersListResponse } from '../types/user'

const BASE_URL = 'https://dummyjson.com'

type DummyJsonUser = {
  id: number
  firstName: string
  lastName: string
  email: string
  image: string
  username: string
  company?: { title?: string }
  address?: { city?: string }
}

type DummyJsonUsersPayload = {
  users: DummyJsonUser[]
  total: number
  skip: number
  limit: number
}

function mapUser(raw: DummyJsonUser): User {
  return {
    id: raw.id,
    firstName: raw.firstName,
    lastName: raw.lastName,
    email: raw.email,
    image: raw.image,
    username: raw.username,
    jobTitle: raw.company?.title,
    city: raw.address?.city,
  }
}

export type FetchUsersPageParams = {
  query: string
  limit: number
  skip: number
}

export async function fetchUsersPage({
  query,
  limit,
  skip,
}: FetchUsersPageParams): Promise<UsersListResponse> {
  const q = query.trim()
  const path = q
    ? `/users/search?q=${encodeURIComponent(q)}&limit=${limit}&skip=${skip}`
    : `/users?limit=${limit}&skip=${skip}`
  const res = await fetch(`${BASE_URL}${path}`)
  if (!res.ok) {
    throw new Error(`Запрос завершился с кодом ${res.status}`)
  }
  const json = (await res.json()) as DummyJsonUsersPayload
  return {
    users: json.users.map(mapUser),
    total: json.total,
    skip: json.skip,
    limit: json.limit,
  }
}
