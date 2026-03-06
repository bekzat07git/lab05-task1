# Lab 5.1 — User Profile (TypeScript & Props)

In this project, TypeScript is used to validate props and data structures:

- `User` interface describes the shape of a user object.
- `SkillLevel` union type defines allowed skill levels.
- `Skill` interface describes a single skill item.

The `UserCard` component uses a `UserCardProps` interface with:

- `user: User` — required user data.
- `isActive?: boolean` — optional flag with default value.
- `children: React.ReactNode` — any renderable content, such as bio or status.

The `SkillList` component accepts `skills: Skill[]` and uses the `SkillLevel` union
type to render different badge colors based on the level.

