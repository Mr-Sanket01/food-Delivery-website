# Contributing to FoodieFrenzy

Thank you for your interest in contributing to **FoodieFrenzy**! We welcome contributions from developers of all skill levels. Whether you're fixing bugs, adding new features, improving documentation, or suggesting enhancements, your help is appreciated.

Please take a moment to review these guidelines before submitting issues or pull requests.

---

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
  - [Reporting Bugs](#reporting-bugs)
  - [Suggesting Features](#suggesting-features)
  - [Submitting Pull Requests](#submitting-pull-requests)
- [Development Setup](#development-setup)
- [Branching and Commit Guidelines](#branching-and-commit-guidelines)
- [Code Style and Quality](#code-style-and-quality)
- [Verification and Testing](#verification-and-testing)

---

## Code of Conduct

Please be respectful and considerate in all interactions within the community. We aim to foster an open, welcoming, and harassment-free environment for everyone.

---

## How Can I Contribute?

### Reporting Bugs

Before creating a bug report, please check existing issues to avoid duplicates. When opening a new issue:

1. Use a clear and descriptive title.
2. Specify the affected component (`frontend`, `admin`, or `backend`).
3. Describe the exact steps to reproduce the issue.
4. Include expected vs. actual behavior.
5. Provide relevant logs, console errors, or screenshots.
6. Include environment details (Node.js version, browser, operating system).

### Suggesting Features

We welcome new ideas! When proposing an enhancement:

1. Check existing issues/discussions to avoid duplicates.
2. Explain the motivation and use case for the proposed feature.
3. Provide a clear description of the expected user experience and API/design changes.

### Submitting Pull Requests

1. Fork the repository and create your branch from `main`.
2. Ensure dependencies install properly and builds succeed in all affected subprojects.
3. Follow the repository's code style and linting standards.
4. Keep pull requests focused on a single change or fix.
5. Provide a clear PR title and detailed description outlining your changes.

---

## Development Setup

FoodieFrenzy is structured into three main modules:
- `backend`: Express & MongoDB REST API server
- `frontend`: Vite + React customer-facing web application
- `admin`: Vite + React restaurant management dashboard

### Prerequisites

- **Node.js**: v18.x or higher (Node 20+ recommended)
- **npm**: v9.x or higher
- **MongoDB**: Local MongoDB instance or MongoDB Atlas cluster connection
- **Stripe Account** *(optional)*: For testing card payment processing

### Step-by-Step Setup

1. **Fork and clone the repository:**
   ```bash
   git clone https://github.com/Mr-Sanket01/food-Delivery-website.git
   cd food-Delivery-website
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   cp .env.example .env    # On Windows: copy .env.example .env
   ```
   Configure your environment variables in `backend/.env`.

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Admin Dashboard Setup:**
   ```bash
   cd ../admin
   npm install
   ```

5. **Start Development Servers:**
   - **Backend** (port 4000):
     ```bash
     cd backend
     npm start
     ```
   - **Frontend** (port 5173):
     ```bash
     cd frontend
     npm run dev
     ```
   - **Admin** (port 5174):
     ```bash
     cd admin
     npm run dev
     ```

---

## Branching and Commit Guidelines

### Branch Naming Convention

- `feature/<feature-name>` for new features
- `fix/<bug-name>` for bug fixes
- `docs/<doc-update>` for documentation updates
- `refactor/<cleanup-name>` for code refactoring

### Commit Message Guidelines

We recommend following the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` A new feature
- `fix:` A bug fix
- `docs:` Documentation-only changes
- `style:` Formatting changes that do not affect code logic
- `refactor:` Code changes that neither fix a bug nor add a feature
- `test:` Adding or updating tests
- `chore:` Maintenance tasks, dependency updates, configuration

*Example:* `feat(admin): add status badge to orders table`

---

## Code Style and Quality

- **JavaScript / React**: Follow standard ESM module syntax and functional React component patterns with hooks.
- **Styling**: Tailwind CSS is used across frontend and admin dashboards.
- **Linting**: Run `npm run lint` in `frontend` and `admin` to verify ESLint rules before committing.

---

## Verification and Testing

Before submitting a pull request, verify that:
1. All client applications build cleanly without errors:
   ```bash
   cd frontend && npm run build
   cd ../admin && npm run build
   ```
2. Backend code passes syntax verification:
   ```bash
   cd ../backend && node --check server.js
   ```
3. API endpoints and UI interactions behave as expected.

Thank you for contributing to FoodieFrenzy!
