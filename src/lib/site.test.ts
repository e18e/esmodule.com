import { describe, expect, it } from 'vitest';
import { canonical_domain, match_domain } from './site.js';

describe('match_domain', () => {
	it('returns each known domain', () => {
		expect(match_domain('esmodule.com')).toBe('esmodule.com');
		expect(match_domain('esmodules.dev')).toBe('esmodules.dev');
	});

	it('ignores case and a trailing dot', () => {
		expect(match_domain('ESModules.DEV')).toBe('esmodules.dev');
		expect(match_domain('esmodules.dev.')).toBe('esmodules.dev');
	});

	it('falls back to the canonical domain for anything else', () => {
		expect(match_domain('localhost')).toBe(canonical_domain);
		expect(match_domain('evil.example')).toBe(canonical_domain);
		expect(match_domain('esmodules.dev.evil.example')).toBe(canonical_domain);
		expect(match_domain('')).toBe(canonical_domain);
	});
});
