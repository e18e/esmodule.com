/** Every domain the site is served from. The first entry is the canonical one. */
export const domains = ['esmodule.com', 'esmodules.dev'] as const;

export type Domain = (typeof domains)[number];

export const canonical_domain: Domain = domains[0];

/**
 * Returns the known domain matching `hostname`, falling back to the canonical
 * domain. Only values from the allowlist are ever returned, so an arbitrary
 * host can never end up rendered on the page.
 */
export function match_domain(hostname: string): Domain {
	const normalized = hostname.toLowerCase().replace(/\.$/, '');
	return domains.find((domain) => domain === normalized) ?? canonical_domain;
}
