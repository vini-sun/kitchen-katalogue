# Git Best Practices for Claude Code

This document outlines the git workflow and best practices for this project.

## Pre-Commit Rules

**MANDATORY CHECKS:**

1. **Build Verification**
   - ALWAYS run `npm run build` before committing
   - Ensure code compiles without errors
   - Fix any TypeScript errors or build failures before proceeding
   - A successful build is non-negotiable

2. **Change Review**
   - Review all changes using `git diff` before staging
   - Understand what's being committed
   - Verify no unintended changes are included
   - Check for debugging code, console.logs, or commented-out code

3. **Security Check**
   - NEVER commit `.env` files
   - NEVER commit API keys, tokens, or credentials
   - NEVER commit sensitive configuration files
   - Double-check staged files for accidental secret inclusions

4. **Repository Hygiene**
   - Verify `.gitignore` is properly configured
   - Ensure build artifacts are ignored
   - Keep repository clean of unnecessary files

## Commit Message Format

Follow **Conventional Commits** specification:

### Structure
```
<type>: <subject>

<body>

<footer>
```

### Types
- **feat**: New feature for the user
- **fix**: Bug fix
- **docs**: Documentation changes
- **style**: Code style changes (formatting, missing semicolons, etc.)
- **refactor**: Code change that neither fixes a bug nor adds a feature
- **test**: Adding or updating tests
- **chore**: Maintenance tasks, dependency updates, tooling changes

### Rules
- Use **imperative mood** in subject line
  - ✅ "Add login button"
  - ❌ "Added login button"
  - ❌ "Adding login button"
- Keep subject line under 50 characters
- Capitalize first letter of subject
- No period at the end of subject
- Separate subject from body with blank line
- Wrap body at 72 characters
- Explain **what** and **why**, not how
- One logical change per commit (atomic commits)

### Examples

**Good:**
```
feat: Add user authentication

Implement JWT-based authentication system to secure API endpoints.
Users can now register, login, and access protected routes.
```

**Good:**
```
fix: Resolve button hover animation glitch

Button was not returning to original position after hover.
Updated transition timing to ensure smooth animation reset.
```

**Bad:**
```
Updated stuff
```

**Bad:**
```
fix: fixed the bug where the button wasn't working properly and also added some new features and updated the README
```

## Workflow

### Development Model
- **Single Branch**: Work directly on `main` branch (solo development)
- **No feature branches**: All changes committed directly to main
- **Linear history**: Keep commit history clean and linear

### Roles and Responsibilities

**Claude Code handles:**
- All git commands (add, commit, push, pull)
- Commit message formatting
- Pre-commit checks and builds
- Repository management
- Ensuring all best practices are followed

**User provides:**
- Feature requests and bug reports
- High-level direction on what to build
- Approval for major changes

**User should NEVER need to:**
- Run git commands manually
- Write commit messages
- Handle merge conflicts (shouldn't occur in solo development)
- Manage branches

### Commit Process

1. User requests changes
2. Claude implements changes
3. Claude runs `npm run build` to verify
4. Claude reviews all changes with `git status` and `git diff`
5. Claude stages appropriate files
6. Claude creates properly formatted commit message
7. Claude commits changes
8. Claude pushes to remote (if requested)

## Security

### Never Commit
- `.env` files
- `.env.local`, `.env.development`, `.env.production`
- API keys or tokens
- Database credentials
- Private keys or certificates
- OAuth secrets
- Any file containing passwords

### Always Check
- Review `git diff` output before committing
- Scan for accidentally included secrets
- Verify `.gitignore` catches sensitive files
- Use placeholder values in example files (`.env.example`)

### If Secrets Are Committed
1. Immediately revoke/rotate the compromised credentials
2. Remove from git history (not just delete and recommit)
3. Update `.gitignore` to prevent recurrence
4. Document the incident

## Build Requirements

### Before Every Commit
```bash
npm run build
```

**Success criteria:**
- Exit code 0
- No TypeScript errors
- No build warnings (or acceptable warnings documented)
- All type checking passes

**If build fails:**
- Fix all errors
- Re-run build
- Do NOT commit until build succeeds

## Additional Best Practices

### Atomic Commits
- One logical change per commit
- If describing commit requires "and", it should be split
- Each commit should leave codebase in working state

### Commit Frequency
- Commit after completing a logical unit of work
- Don't wait too long between commits
- Don't commit incomplete/broken code

### Code Quality
- Ensure consistent formatting before committing
- Remove debugging statements
- Update documentation when needed
- Add tests for new features (when applicable)

---

**Remember:** Claude Code is responsible for maintaining these standards. Every commit should follow these practices without exception.
