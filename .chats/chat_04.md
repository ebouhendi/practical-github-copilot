I asked the github copilot to fix the issues below mentioned by the other app in this course:

Repository: ebouhendi/practical-github-copilot
Analysis Date: 2026-07-12

═══════════════════════════════════════════════════
RECOMMENDATIONS TO IMPROVE REPOSITORY SCORE
═══════════════════════════════════════════════════

1. [Security] Security policy (SECURITY.md)
   Issue: No SECURITY.md found — no responsible disclosure process.

   AI Fix Prompt:
   "Create a SECURITY.md file that explains how to report security vulnerabilities, including contact information and expected response times."

2. [Security] Dependabot / automated dependency updates
   Issue: No Dependabot config — dependencies may go unpatched.

   AI Fix Prompt:
   "Create a .github/dependabot.yml file to enable automated dependency updates for this project's package manager."

3. [Security] License present
   Issue: No license — all rights reserved by default, limiting safe reuse.

   AI Fix Prompt:
   "Add a LICENSE file to the repository. Choose an appropriate open source license (MIT, Apache 2.0, GPL, etc.) based on your project goals."

4. [Documentation] CONTRIBUTING guide
   Issue: No CONTRIBUTING.md — unclear how to contribute.

   AI Fix Prompt:
   "Create a CONTRIBUTING.md file explaining how to set up the development environment, coding standards, how to submit pull requests, and the review process."

5. [Documentation] Changelog
   Issue: No CHANGELOG — release history is undocumented.

   AI Fix Prompt:
   "Create a CHANGELOG.md file documenting all notable changes, new features, bug fixes, and breaking changes for each version release."

6. [CI / CD] GitHub Actions workflows
   Issue: No GitHub Actions workflows — no automated build/test pipeline.

   AI Fix Prompt:
   "Create a .github/workflows/ci.yml file to set up automated testing, linting, and build verification on every push and pull request."

7. [CI / CD] Test framework configured
   Issue: No test configuration found — automated testing appears absent.

   AI Fix Prompt:
   "Set up a testing framework appropriate for this project (Jest for JavaScript, pytest for Python, etc.) and create a tests directory with initial test cases."

8. [CI / CD] Pre-commit hooks
   Issue: No pre-commit hooks — bad code can slip in undetected.

   AI Fix Prompt:
   "Set up pre-commit hooks using a .pre-commit-config.yaml file to automatically run linters, formatters, and checks before each commit."

9. [Code Quality] Code formatter configuration
   Issue: No formatter config — code style may be inconsistent.

   AI Fix Prompt:
   "Add a code formatter like Prettier (JavaScript/TypeScript), Black (Python), or an .editorconfig file to maintain consistent code formatting across the team."

10. [Code Quality] Code coverage configuration
    Issue: No code coverage config — test coverage unknown.

AI Fix Prompt:
"Set up code coverage tracking using tools like Jest coverage, pytest-cov, or Codecov to monitor test coverage and ensure adequate testing."

11. [Code Quality] Containerization (Docker)
    Issue: No Dockerfile — reproducible environments not defined.

AI Fix Prompt:
"Create a Dockerfile and optionally docker-compose.yml to containerize the application and ensure consistent development and deployment environments."

12. [Repo Health] Issue templates
    Issue: No issue templates — inconsistent bug/feature reports.

AI Fix Prompt:
"Create issue templates in .github/ISSUE_TEMPLATE/ for bug reports and feature requests to standardize incoming issues and improve triage efficiency."

13. [Repo Health] Pull request template
    Issue: No PR template — reviews may lack context.

AI Fix Prompt:
"Create a .github/pull_request_template.md file with sections for description, changes made, testing done, and related issues to improve PR quality."

14. [Repo Health] Repository topics/tags
    Issue: No topics set — harder for others to discover the repo.

AI Fix Prompt:
"Add relevant topics/tags to the repository in GitHub settings to improve discoverability (e.g., language, framework, category keywords)."

═══════════════════════════════════════════════════
Total Recommendations: 14

Copy the AI prompts above and paste them into your
code editor to automatically fix these issues!
