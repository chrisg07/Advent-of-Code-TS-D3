import { describe, it, expect } from 'vitest';
import { part1, part2 } from './index';
import { getInput } from 'src/utils/utils';

const exampleInput = `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}
`;

const exampleLine1 = `[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
`

const exampleLine2 = `[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
`

const exampleLine3 = `[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}
`

const fullInputLine1 = `[##...###.#] (0,1,5,6,7,8,9) (4,5) (1,2,3,5,6) (0,3) (8,9) (0,3,5,6,7,8,9) (0,1,4,6,7,9) (1,2) (5,8) {51,38,12,25,9,52,42,42,58,49}
`

describe.only('2025/10', () => {
	it('part1 should return expected value for single line', async () => {
		const result = part1(exampleLine1);
		expect(result).toBe(2);
	});

	it('part1 should return expected value for single line', async () => {
		const result = part1(exampleLine2);
		expect(result).toBe(3);
	});

	it('part1 should return expected value for single line', async () => {
		const result = part1(exampleLine3);
		expect(result).toBe(2);
	});

	it('part1 should return expected value for example input', async () => {
		const result = part1(exampleInput);
		expect(result).toBe(7);
	});

	it('part1 should return a number', async () => {
		const input = await getInput(import.meta.url);
		const result = part1(input);
		expect(result).toBe(535);
	});

	it('part2 should return expected value for single line', async () => {
		const result = part2(exampleLine1);
		expect(result).toBe(10);
	});

	it('part2 should return expected value for example case', async () => {
		const result = part2(exampleInput);
		expect(result).toBe(33);
	});
	
	it('part2 should solve single line from full input', async () => {
		const result = part2(fullInputLine1);
		expect(result).toBe(0);
	});

	// it('part2 should return a number', async () => {
	// 	const input = await getInput(import.meta.url);
	// 	const result = part2(input);
	// 	expect(result).toBe(0);
	// });
});
