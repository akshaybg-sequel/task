# Team Task: backend handoff (for Claude)

You are picking up the backend of **Team Task**, a small task manager (Spring Boot API + React/Vite frontend). The developer is **learning** Spring Boot and React step by step. Read this whole file before you change anything.

## How to work with this developer

- **Make only the change that was asked for, exactly as they describe it.** Don't add extra DTOs, validation, exception handlers, tests or refactors they didn't request. They revert extras. If their spec won't work as written, make the smallest fix and explain why. Mention other possible improvements in one line; don't build them.
- **Database is MySQL** (`taskdb`). Never switch to H2 or another database, even for tests, unless they ask.
- **For paging, sorting and filtering, use Spring's built-in `Pageable` / `Page<T>`.** No custom page wrappers or manual `page`/`size`/`sortBy` parameters.
- **Teaching mode:** when they ask for a "step", put the plan, the concepts, every instruction, the full code, how to check it and "what you learned" in the chat. They usually type the code themselves, so only edit files when they ask you to.
- Comments in the code are short "why" notes. Some lines still have leftover `// NEW` markers from earlier lessons; leave them unless asked.

## Stack and how to run it

| | |
|---|---|
| Spring Boot | 4.1.1 (`spring-boot-starter-webmvc`, `data-jpa`, `validation`, `security`) |
| Java | 21 |
| Database | MySQL `localhost:3306/taskdb`, `ddl-auto=update` (Hibernate creates and changes the tables) |
| JWT | `io.jsonwebtoken` jjwt 0.12.6 (HS256), expiry `app.jwt.expiration-ms=3600000` (1 hour) |
| CORS | `app.cors.allowed-origins` (default `http://localhost:5173`), see `config/WebConfig.java` |
| Run | `cd backend && ./mvnw spring-boot:run` → port 8080 |
| Compile check | `./mvnw -q compile` |

The frontend (`frontend/`, React 19 + Vite + Tailwind v4) calls `/api/v1/**` through the Vite proxy, which forwards to `localhost:8080`. Its API layer lives in `frontend/src/api/` (`client.ts`, `auth.ts`, `tasks.ts`, `users.ts`), and its types in `frontend/src/types/` mirror the backend DTOs field for field. **If you change a DTO, update the matching TypeScript type too.**

## Code layout (`backend/src/main/java/com/example/teamtask/`)

```
controller/  AuthController, TaskController, UserController      (REST, base path /api/v1)
service/     AuthService, TaskService, UserService                (business rules, entity → DTO)
repository/  TaskRepository, UserRepository                       (Spring Data JPA derived queries)
model/       User, Task                                           (JPA entities)
dto/         LoginRequest/Response, RegisterRequest, TaskRequest/Response,
             UserResponse, ProfileResponse, ErrorResponse
security/    JwtService, JwtAuthenticationFilter, CustomUserDetailsService
config/      SecurityConfig (filter chain, BCrypt), WebConfig (CORS)
exception/   GlobalExceptionHandler + TaskNotFound, UserNotFound,
             UsernameAlreadyExists, InvalidCredentials
```

Conventions:
- Each layer has one job. Entities never leave the service layer; controllers return DTOs.
- Use constructor injection.
- Errors go through `GlobalExceptionHandler` and are returned as `ErrorResponse { status, message }`. The frontend shows `message` to the user.

## Data model

- **User**: `id`, `name` (3–50 characters), `username` (unique, 50 max), `password` (BCrypt hash), `@OneToMany tasks` (deleting a user deletes their tasks).
- **Task**: `id`, `title` (3–100 characters), `completed` (boolean), `@ManyToOne user` (column `user_id`).
- There is no task status enum, due date, priority, description or timestamps yet.

## Authentication and data isolation (current behaviour)

1. `POST /api/v1/auth/register`: checks `RegisterRequest` (name 3–50, username 3–50, password 6–100), hashes the password with BCrypt, and returns **201** with `UserResponse {id, name}`. A duplicate username returns **409**.
2. `POST /api/v1/auth/login`: returns `{ token }`, a JWT whose `sub` is the username. A wrong username or password returns **401** "Invalid username or password".
3. Every other endpoint requires `Authorization: Bearer <token>`. The checks happen in this order:
   - `JwtAuthenticationFilter` validates the token and loads the user through `CustomUserDetailsService` (everyone has role `USER`).
   - A missing or bad token returns **401** (`HttpStatusEntryPoint`). Sessions are STATELESS and CSRF is disabled.
4. **Each user can only reach their own data.**
   - Controllers take `@AuthenticationPrincipal UserDetails principal` and pass `principal.getUsername()` to the service.
   - Repository queries filter on the owner's username, for example `findByIdAndUserUsername`.
   - Someone else's task or user id returns **404**, not 403, so the response doesn't reveal that it exists.
   - `TaskRequest` has **no `userId`**: new tasks always belong to the logged-in user.

## Endpoints (all under `/api/v1`)

| Method | Path | Auth | What it does |
|---|---|---|---|
| POST | `/auth/register` | public | Create an account → 201 `UserResponse` |
| POST | `/auth/login` | public | → `{ token }` |
| GET | `/users/me` | JWT | `ProfileResponse {id, name, username, totalTasks, completedTasks}` |
| GET | `/users/{id}` | JWT | Only your own id; otherwise 404 |
| DELETE | `/users/{id}` | JWT | Delete your own account (and its tasks); otherwise 404 |
| GET | `/tasks` | JWT | All of my tasks (`List<TaskResponse>`) |
| POST | `/tasks` | JWT | Create a task owned by me; body `{title, completed}` |
| GET | `/tasks/{id}` | JWT | One of my tasks; otherwise 404 |
| PUT | `/tasks/{id}` | JWT | Update `title` and `completed` |
| DELETE | `/tasks/{id}` | JWT | → 204 |
| GET | `/tasks/completed?completed=&page=&size=&sort=` | JWT | `Page<TaskResponse>`, mine only |
| GET | `/tasks/search?title=&page=&size=&sort=` | JWT | `Page<TaskResponse>`, mine only, case-insensitive "contains" |

`TaskResponse` = `{id, title, completed, userId}`.

**Removed on purpose** (they exposed other users' data): `GET /users`, `GET /users/search`, `GET /tasks/user/{userId}`. Don't bring them back without an admin role.

## Project state and things to know

- Branch `feature/frontend_loginRegister`. The data-isolation work above is **not committed yet**; check `git status`.
- **`backend/target/` is tracked in git** (43 files) and there is no `.gitignore` for it. Build output shows up in every diff.
- **Secrets are committed**: the DB password and `app.jwt.secret` are in `application.properties`, and the DB password is also in `SETUP_GUIDE.md`. Never copy them into anything you write.
- `SETUP_GUIDE.md` is out of date: it shows old paths (`d:\...`) and URLs without `/api/v1`.
- `api-tests.http` still calls the removed endpoints and assumes user-ID-based access, so many of its expected results are now wrong.
- Tests: only `TeamtaskApplicationTests.contextLoads()`, which needs a running MySQL. There are no unit or integration tests.
- The frontend's "In Progress" board column is always empty, because a task only has `completed: true/false`.

## Suggested next steps (biggest value first; confirm with the developer before starting each one)

1. **Housekeeping:** commit the isolation work, add a `.gitignore` for `backend/target/` and run `git rm -r --cached backend/target`, and update `api-tests.http` to the new endpoints, including two-user isolation checks (user B gets 404 on user A's task).
2. **Move secrets out of the repo:** use `${DB_PASSWORD}` / `${JWT_SECRET}` environment variables (with an `.env.example`), then rotate the JWT secret and the DB password, since both are already in git history.
3. **Task status for the kanban board:** replace `completed` with `enum TaskStatus { TODO, IN_PROGRESS, DONE }`.
   - Plan how existing rows move over: `completed=true` → DONE, otherwise TODO.
   - Update `TaskRequest`/`TaskResponse`, the counts in `ProfileResponse`, the `/tasks/completed` filter (maybe a new `/tasks?status=`), and the frontend `Task` type and `TaskBoard` columns.
4. **More task fields** the UI design already has room for: `description`, `dueDate` (LocalDate), `priority` (LOW/MEDIUM/HIGH), and `createdAt`/`updatedAt` (`@CreationTimestamp`/`@UpdateTimestamp`).
5. **Profile management:**
   - `PUT /users/me` to change the name.
   - `PUT /users/me/password`, which requires the current password.
   - Delete-account confirmation.
6. **Better token handling:** refresh tokens or a longer expiry, plus logout or token revocation if needed. Right now the frontend just logs out when it gets a 401.
7. **Error handling:**
   - Map `UsernameNotFoundException`, `AccessDeniedException`, a malformed JSON body (`HttpMessageNotReadableException`), a missing query parameter and type mismatches to clean `ErrorResponse`s.
   - Add a catch-all 500 that doesn't leak stack traces.
8. **Tests** (only when asked; keep MySQL, or ask before adding Testcontainers MySQL):
   - `@WebMvcTest` for the controllers.
   - Service tests with mocks.
   - An isolation test proving one user can't read, update or delete another user's tasks.
9. **Later:** teams or projects (a `Project` entity with members, matching the sidebar's Projects/Channels in the frontend), an admin role (`hasRole("ADMIN")`) if listing users is ever needed again, Flyway migrations instead of `ddl-auto=update`, and OpenAPI docs (springdoc).

## Before you finish any backend task

- `./mvnw -q compile` passes.
- If a DTO or endpoint changed, update `frontend/src/types/*` and `frontend/src/api/*`, then run `cd frontend && npm run typecheck && npm run lint`.
- Every new endpoint scopes its data to `principal.getUsername()`.
- Tell the developer to restart the backend; there's no hot reload.
