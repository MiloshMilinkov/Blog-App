# Blog App

A Vue and Express blogging project with registration, sign-in, post search and an editor. Readers can browse posts and open a single article. The frontend also provides controls for creating, editing and deleting posts.

> **⚠️ View only — not open source.**
> This code is public for viewing only. Copying, modifying, deploying, redistributing or reusing any part of it (code, design, texts or branding), or using it to train AI models, is not allowed without written permission. See [LICENSE](LICENSE).

## From page to API

| Task | Vue interface | Express routes |
| --- | --- | --- |
| **Browse** | [Post list](vue/src/components/Posts/StoredPosts.vue) and [article view](vue/src/components/Posts/PostDetail.vue) | [List, search and retrieve posts](server/routes/posts.js) |
| **Write** | [Create](vue/src/components/Posts/CreatePost.vue) and [edit](vue/src/components/Posts/EditPost.vue) forms | [Create, update and delete](server/routes/posts.js) |
| **Sign in** | [Registration and login](vue/src/components/Users) | [Register, log in, log out and check the current user](server/routes/users.js) |

[Vue Router](vue/src/router/router.js) switches between views. The server separates [request validation](server/validators), [controllers](server/controllers) and [database operations](server/Services).

## Local development

Use Node.js 20.19 or later. The server uses MongoDB and Redis. Keep its local configuration outside version control.

| Terminal | Working directory | Install | Start |
| --- | --- | --- | --- |
| API | Repository root | `npm ci` | `npm run dev` |
| Web app | [vue](vue) | `npm ci` | `npm run dev` |

### Available checks

- `npm test` at the root runs the [offline database tests](test/mongodb.test.js).
- `npm run typecheck` at the root covers the database configuration and models.
- `npm run build` in `vue/` builds the frontend with Vite.

## How it was built

The [Vue 3 frontend](vue/src) uses Vue Router, Axios and Tailwind CSS. The [Express entry point](app.js) connects the API to [Mongoose models](server/Models) for users and posts. Redis supports request rate limiting.

[Development workflow](https://github.com/MiloshMilinkov/claude-workflow) · [Project guide](CLAUDE.md)

## License

Copyright © 2025-2026 Miloš Milinkov. All rights reserved.

This project is proprietary and **not** open source. No licence is granted to use, copy, modify, deploy or distribute it. See [LICENSE](LICENSE) for the full terms. For permission requests, contact milos300399@gmail.com.

Security issues: see [SECURITY.md](SECURITY.md).
