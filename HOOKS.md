# Pre-commit Hooks Setup

This project uses Husky and lint-staged to run pre-commit hooks.

## What Happens on Commit

Before each commit, the following checks are automatically run:

1. **ESLint**: Lints your JavaScript/TypeScript code
2. **Prettier**: Formats your code for consistency
3. **TypeScript**: Checks for type errors (if configured)

## Initial Setup

After cloning the repository, run:

```bash
npm install
npm run prepare
```

This will install Husky and set up the Git hooks.

## Manually Running Checks

You can manually run the checks without committing:

```bash
# Format all files
npm run format

# Check formatting
npm run format:check

# Lint code
npm run lint

# Run tests
npm test
```

## Skipping Hooks (Use with Caution)

If you absolutely need to skip pre-commit hooks:

```bash
git commit --no-verify -m "your message"
```

**Note**: Only skip hooks when necessary, as they help maintain code quality.

## Troubleshooting

### Hooks not running

If hooks aren't running, reinstall them:

```bash
npm run prepare
```

### Permission errors

On Unix systems, ensure hook files are executable:

```bash
chmod +x .husky/*
```
