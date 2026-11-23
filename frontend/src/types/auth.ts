// Same fields as backend dto/LoginRequest.java
export interface LoginRequest {
  username: string
  password: string
}

// Same fields as backend dto/LoginResponse.java
export interface LoginResponse {
  token: string
}
