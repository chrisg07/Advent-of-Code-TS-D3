import { describe, it, expect } from 'vitest';
import { part1, part2 } from './index';
import { getInput } from 'src/utils/utils';

const exampleInput = `obbvb
`;

const ryansInput = `vbgyor
`;

const exampleInputPart2 = `rybryb
`;

describe('2026/02', () => {
	it('part1 should return expected value for example case', async () => {
		const result = part1(exampleInput);
		expect(result).toBe(16);
	});

	it('part1 should return a number', async () => {
		const input = await getInput(import.meta.url);
		const result = part1(input);
		expect(result).toBe(3895);
	});

	it('part2 should return expected value for example case', async () => {
		const result = part2(exampleInputPart2);
		expect(result).toBe(32);
	});

	
	it('part2 should return a number', async () => {
		const input = await getInput(import.meta.url);
		const result = part2(input);
		expect(result).toBe(6337);
	});
});
