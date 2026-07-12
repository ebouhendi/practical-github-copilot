# Contributing to Practical GitHub Copilot

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Git

### Development Environment Setup

1. **Fork the repository** on GitHub

2. **Clone your fork**:

   ```bash
   git clone https://github.com/YOUR_USERNAME/practical-github-copilot.git
   cd practical-github-copilot
   ```

3. **Add the upstream repository**:

   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/practical-github-copilot.git
   ```

4. **Install dependencies**:

   ```bash
   npm install
   ```

5. **Start the development server**:

   ```bash
   npm run dev
   ```

   The application should now be running at `http://localhost:5173`

## Development Workflow

### Before You Start

1. **Create a new branch** for your changes:

   ```bash
   git checkout -b feature/your-feature-name
   ```

   Use descriptive branch names:
   - `feature/` for new features
   - `fix/` for bug fixes
   - `docs/` for documentation changes
   - `refactor/` for code refactoring

2. **Keep your fork updated**:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

### Making Changes

1. **Follow coding standards**:
   - TypeScript for type safety
   - Use functional components with hooks
   - Follow ESLint rules (run `npm run lint`)
   - Write meaningful commit messages

2. **Code formatting**:
   - Code is automatically formatted with Prettier
   - Pre-commit hooks will run linting and formatting

3. **Commit your changes**:

   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

   Follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation changes
   - `style:` for formatting changes
   - `refactor:` for code refactoring
   - `test:` for adding tests
   - `chore:` for maintenance tasks

### Testing

1. **Run the linter**:

   ```bash
   npm run lint
   ```

2. **Build the project**:

   ```bash
   npm run build
   ```

3. **Run tests** (if available):
   ```bash
   npm test
   ```

## Submitting a Pull Request

1. **Push your changes** to your fork:

   ```bash
   git push origin feature/your-feature-name
   ```

2. **Open a Pull Request** on GitHub:
   - Provide a clear title and description
   - Reference any related issues
   - Explain what changes you made and why
   - Include screenshots for UI changes

3. **Wait for review**:
   - Maintainers will review your PR
   - Address any feedback or requested changes
   - Keep the PR updated with the main branch

## Code Review Process

- All submissions require review before merging
- Reviewers may request changes or ask questions
- Be responsive to feedback
- Be patient - reviews may take a few days

## Reporting Bugs

1. **Check existing issues** to avoid duplicates
2. **Use the bug report template**
3. **Include**:
   - Clear description of the bug
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots if applicable
   - Environment details (OS, browser, Node version)

## Requesting Features

1. **Check existing issues** to avoid duplicates
2. **Use the feature request template**
3. **Explain**:
   - What problem the feature solves
   - How it would work
   - Why it would be useful
   - Possible implementation approach

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Assume good intentions
- No harassment or discriminatory behavior

## Questions?

If you have questions about contributing, feel free to:

- Open a discussion on GitHub
- Comment on an existing issue
- Reach out to the maintainers

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing to make this project better! 🎉
