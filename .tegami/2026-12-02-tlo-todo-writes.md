---
packages:
  '@2digits/tlo-mcp': minor
---

### Expose `CreateTodo`, `UpdateTodo` and `LinkTodo`

The gateway now forwards Orbit's `CreateTodo`, `UpdateTodo` and `LinkTodo` tools, so agents can create cards on a board, edit a card's title, description, owner, due date, priority or label, and link a card to a project task, ticket or other object. Each remains a single Orbit write that Executor approves separately. `GetBoardContext` lists them among the write tools for board changes.
