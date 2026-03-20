/** Поля пользователя для отображения в каталоге. */
export type User = {
  id: number
  firstName: string
  lastName: string
  email: string
  image: string
  username: string
  jobTitle: string | undefined
  city: string | undefined
}

export type UsersListResponse = {
  users: User[]
  total: number
  skip: number
  limit: number
}
