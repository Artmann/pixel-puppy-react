# Pixel Puppy React Library - AI Agent Guide

This is a React component library package that provides an optimized Image
component for the Pixel Puppy image transformation service.

## Development Tools

Default to using Bun instead of Node.js for all development tasks:

- Use `bun install` instead of `npm install`, `yarn install`, or `pnpm install`
- Use `bun run <script>` instead of `npm run <script>`, `yarn run <script>`, or
  `pnpm run <script>`
- Use `bun test` instead of `jest`, `vitest`, or other test runners
- Bun automatically loads .env files, so don't use dotenv

## Testing

Use `bun test` to run tests with Vitest and React Testing Library:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Image } from './Image'

describe('Image', () => {
  it('renders with correct URL', () => {
    render(
      <Image
        alt="Test"
        project="test-project"
        src="https://example.com/image.jpg"
      />
    )

    const img = screen.getByAltText('Test') as HTMLImageElement
    expect(img.src).toContain('pixelpuppy.io')
  })
})
```

Run tests with coverage:

```bash
bun run test:coverage
```

### Testing Best Practices

- Use React Testing Library for all component tests
- Test user-facing behavior, not implementation
- Use `screen.getByRole`, `screen.getByAltText`, etc.
- Avoid testing internal state or implementation details
- Test prop forwarding and ref forwarding
- Test transformation options (width, format)

## Building

This is a library package that builds to both CommonJS and ESM formats using
Rolldown:

```bash
bun run build
```

The build process:

1. Bundles code with Rolldown → `dist/index.cjs` and `dist/index.mjs`
2. Generates TypeScript declarations with `tsc` → `dist/index.d.ts`

Build configuration:

- `rolldown.config.ts` - Bundler configuration
- `tsconfig.build.json` - TypeScript declaration configuration
- `vitest.config.ts` - Test configuration (jsdom environment)

## Publishing

The package automatically builds before publishing via the `prepublishOnly`
hook. To publish:

```bash
npm publish
```

This will automatically run `bun run build` first.

## Library Architecture

This is a simple React component library with minimal surface area:

- `src/index.ts` - Main entry point (re-exports)
- `src/Image.tsx` - Image component with forwardRef
- `src/Image.test.tsx` - Comprehensive test suite

The component wraps the standard HTML `<img>` element and uses
`@pixel-puppy/javascript` to build transformation URLs.

### Key Design Decisions

1. **Dependency on @pixel-puppy/javascript** - Uses the core library for URL
   building rather than duplicating logic
2. **forwardRef** - Allows parent components to access the underlying img
   element
3. **Prop spreading** - Forwards all standard HTML img attributes
4. **TypeScript strict mode** - Fully typed with comprehensive type safety

## Dependencies

The library has these dependencies:

- Runtime: `@pixel-puppy/javascript` for URL building
- Peer: `react`, `react-dom` (not bundled)
- Build: `rolldown` for bundling
- Test: `vitest`, `@testing-library/react`, `jsdom`
- Dev: `prettier` for formatting

## Package Configuration

The package.json uses modern package exports for dual CJS/ESM support:

```json
{
  "type": "module",
  "main": "dist/index.cjs",
  "module": "dist/index.mjs",
  "types": "dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.cjs"
    }
  }
}
```

This ensures compatibility with both ESM and CommonJS consumers.

## Code Style

- Use Prettier for formatting: `bun run format`
- Write JSDoc comments for public APIs
- Include @example tags in JSDoc
- Use TypeScript strict mode
- Prefer functional components (no class components)
- Use forwardRef when exposing component refs

## React Component Guidelines

### Component Structure

```tsx
import { forwardRef, type HTMLAttributes } from 'react'

export interface ComponentProps
  extends HTMLAttributes<HTMLElement> {
  // Custom props here
}

export const Component = forwardRef<HTMLElement, ComponentProps>(
  ({ prop, ...htmlProps }, ref) => {
    // Component logic
    return <element ref={ref} {...htmlProps} />
  }
)

Component.displayName = 'Component'
```

### Props Best Practices

- Omit conflicting props using `Omit<>` utility type
- Spread remaining HTML props with `{...props}`
- Document all props with JSDoc
- Use TypeScript unions for limited options (e.g., `'webp' | 'png'`)

## Common Tasks

**Add a new prop to the Image component:**

1. Update `ImageProps` interface in `src/Image.tsx`
2. Add JSDoc documentation for the prop
3. Update component implementation
4. Add tests in `src/Image.test.tsx`
5. Update README.md with examples
6. Run `bun test` and `bun run build` to verify

**Update dependencies:**

```bash
bun install <package>
```

**Run specific test file:**

```bash
bun test src/Image.test.tsx
```

**Type check without emitting files:**

```bash
bun tsc --noEmit
```

## Testing Environment

The test environment is configured for React component testing:

- **Test runner**: Vitest
- **DOM environment**: jsdom (simulates browser)
- **Testing library**: React Testing Library
- **Matchers**: jest-dom (via vitest.setup.ts)

### Available Matchers

jest-dom provides these useful matchers:

- `toBeInTheDocument()`
- `toHaveAttribute(name, value)`
- `toHaveClass(...classes)`
- `toBeVisible()`
- `toHaveStyle(styles)`

## CI/CD

The project uses GitHub Actions for continuous integration:

- **Build**: Runs `bun run build`
- **Typecheck**: Runs `bun tsc --noEmit`
- **Test**: Runs `bun test`

All three run in parallel on every push and pull request.

## Related Packages

- `@pixel-puppy/javascript` - Core library for URL building (this package
  depends on it)

## Troubleshooting

**Build fails with TypeScript errors:**

- Run `bun tsc --noEmit` to see detailed errors
- Check that `tsconfig.json` and `tsconfig.build.json` are correct
- Ensure all imports are properly typed

**Tests fail:**

- Check that `vitest.setup.ts` is being loaded
- Verify jsdom environment is configured in `vitest.config.ts`
- Ensure React and React Testing Library versions are compatible

**Bundling issues:**

- Verify externals are correct in `rolldown.config.ts`
- Check that peer dependencies aren't being bundled
- Run `bun run build` and inspect `dist/` output

For more details, see CONTRIBUTING.md.
