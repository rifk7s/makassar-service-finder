import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Unmount everything a test rendered. Without Vitest globals, Testing Library
// does not do this by itself, and React work left over from a test can then run
// after the test environment is gone ("window is not defined").
afterEach(() => {
  cleanup();
});
