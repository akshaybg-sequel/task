// Same fields as backend dto/UserResponse.java  (Long id, String name)
export interface User {
  id: number
  name: string
}

// Same fields as backend dto/RegisterRequest.java
export interface RegisterRequest {
  name: string
  username: string
  password: string
}

// Same fields as backend dto/ProfileResponse.java  (GET /users/me)
export interface Profile {
  id: number
  name: string
  username: string
  totalTasks: number
  completedTasks: number
}
