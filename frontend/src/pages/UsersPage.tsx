import { useEffect, useState } from 'react'
import { Card, CardContent } from '@mui/material'
import { toErrorMessage } from '../api/client'
import { getUsers } from '../api/users'
import LoadingSpinner from '../components/atoms/LoadingSpinner'
import MessageAlert from '../components/atoms/MessageAlert'
import PageTitle from '../components/atoms/PageTitle'
import UserList from '../components/organisms/UserList'
import type { User } from '../types/user'


function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  // Runs once, right after the page appears: load the users.
  useEffect(() => {
    getUsers()
      .then((data) => setUsers(data))
      .catch((err: unknown) => setError(toErrorMessage(err)))
      .finally(() => setLoading(false))
  }, [])

  return (
      <Card>
        <CardContent className="flex flex-col gap-4">
          <PageTitle>Users</PageTitle>

          {loading && <LoadingSpinner />}
          <MessageAlert message={error} />
          {!loading && !error && <UserList users={users} />}
        </CardContent>
      </Card>
  )

}

export default UsersPage
