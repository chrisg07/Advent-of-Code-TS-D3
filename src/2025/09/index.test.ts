import { describe, it, expect } from 'vitest';
import { part1, part2 } from './index';
import { getInput } from 'src/utils/utils';

const exampleInput = `7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3
`;

const exampleInput1 = `7,1
11,7
`;
describe('2025/09', () => {
	it('part1 should return expected value for example case', async () => {
		const result = part1(exampleInput);
		expect(result).toBe(50);
	});

	it('part1 should correctly calculate the area of a rectangle with two points at 7,1 and 11,7', async () => {
		const result = part1(exampleInput1);
		expect(result).toBe(35);
	});

	it('part1 should return a number', async () => {
		const input = await getInput(import.meta.url);
		const result = part1(input);
		expect(result).toBeLessThan(9324219844);
		expect(result).toBe(4777967538);
	});

	// it('part2 should return expected value for example case', async () => {
	// 	const result = part2(exampleInput);
	// 	expect(result).toBe(0);
	// });
	
	// it('part2 should return a number', async () => {
	// 	const input = await getInput(import.meta.url);
	// 	const result = part2(input);
	// 	expect(result).toBe(0);
	// });
});
