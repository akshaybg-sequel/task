import { ListItem, ListItemText } from '@mui/material'
import type { User } from '../../types/user'

interface UserListItemProps {
  user: User
}

function UserListItem({ user }: UserListItemProps) {
  return (
    <ListItem divider>
      <ListItemText primary={user.name} secondary={`ID: ${user.id}`} />
    </ListItem>
  )
}

export default UserListItem
