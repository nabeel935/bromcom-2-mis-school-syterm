# Contributing Guidelines

Thank you for your interest in contributing to the School Management System!

## Code of Conduct

- Be respectful and inclusive
- Report security issues privately to the maintainers
- Focus on constructive feedback

## How to Contribute

### Reporting Bugs

1. Check existing issues first
2. Include:
   - Description of the bug
   - Steps to reproduce
   - Expected vs actual behavior
   - Browser and OS information

### Suggesting Features

1. Check existing issues
2. Describe the feature and use case
3. Provide examples if possible

### Submitting Changes

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Test thoroughly
5. Commit with clear messages: `git commit -m "Add: description"`
6. Push to your fork: `git push origin feature/your-feature`
7. Open a Pull Request

## Coding Standards

- Use TypeScript for type safety
- Follow existing code style (use ESLint: `npm run lint`)
- Write descriptive commit messages
- Add comments for complex logic
- Keep components focused and reusable

## Component Structure

```typescript
"use client"; // Add for client components

import { useState, useEffect } from "react";
import { useStudentStore } from "../lib/studentStore";

export default function ComponentName() {
  // Logic here
  return (
    <div>
      {/* JSX here */}
    </div>
  );
}
```

## Styling

- Use Tailwind CSS classes
- Prefer utility classes over custom CSS
- Use responsive prefixes (md:, lg:, etc.)

## Testing

- Test locally before submitting PR
- Verify functionality across browsers
- Check localStorage behavior
- Test modal/form interactions

## Pull Request Process

1. Update README.md if needed
2. Describe changes clearly
3. Link related issues
4. Request review from maintainers
5. Address feedback promptly

## Branch Naming

- `feature/` - New features
- `fix/` - Bug fixes
- `docs/` - Documentation
- `refactor/` - Code improvements
- `style/` - CSS/formatting

## Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

Types: feat, fix, docs, style, refactor, test, chore

Example:
```
feat: Add detention records to student behavior tracking

- Added detention property to Student interface
- Created detention input modal
- Updated dashboard detention count

Closes #15
```

## Questions?

Open an issue with the `question` label or contact the maintainers.

---

Thank you for helping improve SMS!
