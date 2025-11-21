# Contributing to @pixel-puppy/react

Thank you for your interest in contributing to the Pixel Puppy React library!
This document provides guidelines and instructions for contributing.

## Prerequisites

Before you begin, ensure you have the following installed:

- [Bun](https://bun.sh) (latest version) - JavaScript runtime and package
  manager
- [Git](https://git-scm.com) - Version control
- A text editor or IDE (VS Code recommended)

## Development Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/Artmann/pixel-puppy-react.git
   cd pixel-puppy-react
   ```

2. **Install dependencies**

   ```bash
   bun install
   ```

3. **Run tests to verify setup**

   ```bash
   bun test
   ```

## Project Structure

```
pixel-puppy-react/
├── src/
│   ├── index.ts         # Main entry point
│   ├── Image.tsx        # Image component
│   └── Image.test.tsx   # Component tests
├── dist/                # Built output (generated)
├── package.json         # Package configuration
├── tsconfig.json        # TypeScript config (development)
├── tsconfig.build.json  # TypeScript config (build)
├── rolldown.config.ts   # Bundler configuration
├── vitest.config.ts     # Test configuration
└── README.md            # Documentation
```

## Development Workflow

### Running Tests

Run tests in watch mode during development:

```bash
bun test
```

Run tests once with coverage:

```bash
bun run test:coverage
```

### Building the Package

Build both CommonJS and ESM bundles plus TypeScript declarations:

```bash
bun run build
```

This will:

1. Bundle the code using Rolldown → `dist/index.cjs` and `dist/index.mjs`
2. Generate TypeScript declarations → `dist/index.d.ts` and related files

### Code Formatting

Format all files with Prettier:

```bash
bun run format
```

Check formatting without making changes:

```bash
bun run prettier --check .
```

### Type Checking

Check TypeScript types without emitting files:

```bash
bun tsc --noEmit
```

## Making Changes

### Adding a New Feature

1. **Create a feature branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**

   - Add your feature code
   - Update or add tests
   - Update documentation if needed

3. **Ensure tests pass**

   ```bash
   bun test
   ```

4. **Ensure code builds**

   ```bash
   bun run build
   ```

5. **Format your code**

   ```bash
   bun run format
   ```

6. **Commit your changes**

   ```bash
   git add .
   git commit -m "Add feature: description of your feature"
   ```

7. **Push and create a pull request**
   ```bash
   git push origin feature/your-feature-name
   ```

### Fixing a Bug

Follow the same process as adding a feature, but use a branch name like
`fix/issue-description`.

## Code Style

### General Guidelines

- Use TypeScript for all code
- Write JSDoc comments for public APIs
- Include `@example` tags in JSDoc for usage examples
- Keep functions small and focused
- Prefer functional patterns over classes
- Use descriptive variable names

### TypeScript

- Enable strict mode (already configured)
- Avoid `any` types - use `unknown` if type is truly unknown
- Prefer interfaces for public APIs
- Use type inference where possible

### React

- Use functional components only (no class components)
- Use `forwardRef` when exposing component refs
- Properly type all props with TypeScript
- Use the `React.FC` type only when necessary
- Prefer composition over complex prop patterns

### Code Formatting

This project uses Prettier with the following configuration:

- Single quotes
- No semicolons
- 2 space indentation
- Arrow function parentheses always
- Trailing commas: none

Format on save is recommended. The configuration is in `.prettierrc.json`.

## Testing Guidelines

### Writing Tests

- Use Vitest with React Testing Library
- Test user-facing behavior, not implementation details
- Use descriptive test names that explain the expected behavior
- Group related tests with `describe` blocks
- Follow the Arrange-Act-Assert pattern

### Test Structure

```tsx
describe('Component', () => {
  describe('feature group', () => {
    it('does something specific', () => {
      // Arrange - set up test data and render
      render(<Component prop="value" />)

      // Act - interact with the component
      const element = screen.getByRole('img')

      // Assert - verify the outcome
      expect(element).toHaveAttribute('src', 'expected-value')
    })
  })
})
```

### What to Test

- Component renders correctly with required props
- Props are properly forwarded to HTML elements
- Transformation options work as expected
- Refs are properly forwarded
- Edge cases and error conditions

### What Not to Test

- Implementation details (internal state, methods)
- Third-party library behavior (React, @pixel-puppy/javascript)
- Styles and visual appearance (unless functional requirement)

## Publishing

The package is published to npm. Only maintainers can publish new versions.

### Publishing Process (Maintainers Only)

1. **Update version in package.json**

   ```bash
   # Update version using npm
   npm version patch|minor|major
   ```

2. **Build and test**

   ```bash
   bun run build
   bun test
   ```

3. **Publish to npm**
   ```bash
   npm publish
   ```

The `prepublishOnly` hook will automatically build the package before
publishing.

## Dependencies

### Runtime Dependencies

- `@pixel-puppy/javascript` - Core URL building logic

### Peer Dependencies

- `react` - React library (^18)
- `react-dom` - React DOM library (^18)
- `typescript` - TypeScript compiler (^5)

### Development Dependencies

- `@testing-library/jest-dom` - Jest DOM matchers for Vitest
- `@testing-library/react` - React testing utilities
- `@types/react` - TypeScript types for React
- `@types/react-dom` - TypeScript types for React DOM
- `@vitest/coverage-v8` - Code coverage for Vitest
- `jsdom` - JavaScript implementation of DOM (for testing)
- `prettier` - Code formatter
- `rolldown` - JavaScript bundler
- `vitest` - Test framework

## Build System

### Rolldown (Bundler)

The project uses Rolldown to create optimized bundles:

- **Input**: `src/index.ts`
- **Outputs**:
  - `dist/index.mjs` - ES Module format
  - `dist/index.cjs` - CommonJS format
- **External**: `react`, `react-dom`, `@pixel-puppy/javascript` (not bundled)

### TypeScript (Type Declarations)

TypeScript compiler generates type declaration files:

- **Input**: All files in `src/` (except `*.test.tsx`)
- **Output**: Type declarations in `dist/` with source maps
- **Config**: `tsconfig.build.json`

### Vitest (Testing)

Vitest provides fast unit testing with React Testing Library:

- **Environment**: jsdom (simulates browser DOM)
- **Setup**: `vitest.setup.ts` configures jest-dom matchers
- **Coverage**: V8 coverage provider

## Questions or Issues?

- Open an issue on GitHub for bugs or feature requests
- Check existing issues before creating a new one
- Provide reproduction steps for bugs
- Include environment details (Bun version, OS, etc.)

Thank you for contributing!
