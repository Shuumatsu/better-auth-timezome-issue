database: neon region AWS Asia Pacific 1 (Singapore)
local: jp timezome

totally start from fresh: 
1. `bun install`
2. `bun run prisma:generate && bun run better-auth:generate && bun run prisma:generate && bun run prisma:migrate`

```
bun ./index.ts // modify index.ts to use pg pool or kysely adapter
```

http://localhost:3000/auth/sign-in/magic-link

results: 

using pool:
local machine time: jp timezone 21:42
in database: ![](./pool.png)

---

using kysely:
local machine time: jp timezone 21:46
in database: ![](./kysely.png)