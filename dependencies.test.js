import { readFileSync } from 'node:fs';

test("locks every cross-spawn dependency to the security override", () => {
    const manifest = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));
    const lock = JSON.parse(readFileSync(new URL('./package-lock.json', import.meta.url), 'utf8'));
    const dependencies = Object.entries(lock.packages)
        .filter(([path]) => path.endsWith('node_modules/cross-spawn'));

    expect(manifest.overrides['cross-spawn']).toBeDefined();
    expect(dependencies.length).toBeGreaterThan(0);
    for (const [, dependency] of dependencies) {
        expect(dependency.version).toBe(manifest.overrides['cross-spawn']);
    }
});
