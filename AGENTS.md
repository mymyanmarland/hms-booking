# Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ before writing any code.

## Unit Testing

### Framework & Tools
- **Runner:** Vitest (`^2.1.9`)
- **Environment:** `jsdom` — React Native components render via `react-native-web`
- **Assertions:** Vitest built-ins + `@testing-library/jest-dom`
- **React testing:** `@testing-library/react` with `react-native-web` alias

### Running Tests
```bash
npm test            # vitest run — single pass
npm run test:watch  # vitest — watch mode
npm run test:coverage # vitest run --coverage
```

### Config
- `vitest.config.ts` aliases `react-native` → `react-native-web`
- `vitest.setup.ts` stubs Expo modules (router, secure-store, safe-area, etc.)
- jsdom environment handles React Native View/Text as browser divs/spans

### Mocking Patterns
- **Expo Router:** `vi.mock("expo-router", ...)` returning mock useRouter/useSearchParams
- **expo-secure-store / expo-constants:** stubbed in `vitest.setup.ts`
- **fetch:** use `Object.defineProperty(globalThis, "fetch", { value: mockFn, configurable: true })` inside each test
- **Auth context:** `vi.mock("@/lib/auth/provider")` with factory providing required functions

### Component Testing
- Use `@testing-library/react` with jsdom
- For `Pressable`: add `testID` prop to the component and query by `getByTestId`
- For `TextInput`: use `getByRole("textbox")` or `getByPlaceholderText(...)` with `fireEvent.change`
- For async state: `await waitFor(() => { expect(...) })`
- Use `userEvent.setup()` for interactions
- For React Native `ThemedText` / `Icon`: they render as `<span>` — query by text or `testID`

### Test File Conventions
- Location: co-locate with the file under test (`ComponentName.test.tsx`)
- Naming: `*.test.{ts,tsx}` — never `.spec.*`
- Rename `.ts` to `.tsx` if the file contains JSX (esbuild transform rules)

### What to Test
- Zod schemas: valid/invalid combos, edge cases
- Pure utility functions: all branches
- Reducers/contexts: every action + state transition
- React Native components: render, interaction, validation

### What NOT to Test
- Expo Router internals, native modules, platform-specific behavior
- Third-party library implementation details
