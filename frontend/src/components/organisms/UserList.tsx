import { List, Typography } from '@mui/material'
import type { User } from '../../types/user'
import UserListItem from '../molecules/UserListItem'

interface UserListProps {
  users: User[]
}

function UserList({ users }: UserListProps) {
  if (users.length === 0) {
    return <Typography color="text.secondary">No users found.</Typography>
  }

  return (
    <List>
      {users.map((user) => (
        <UserListItem key={user.id} user={user} />
      ))}
    </List>
  )
}

export default UserList
