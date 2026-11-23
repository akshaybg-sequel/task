// Same fields as backend dto/TaskResponse.java
export interface Task {
  id: number
  title: string
  completed: boolean
  userId: number
}

// Same fields as backend dto/TaskRequest.java (what we SEND to create/update)
export interface TaskRequest {
  title: string
  completed: boolean
  userId: number
}
