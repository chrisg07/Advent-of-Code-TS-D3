import { describe, it, expect } from 'vitest';
import { part1, part2 } from './index';
import { getInput } from 'src/utils/utils';

const exampleInput = `123
456
`;

const oneSquare = `#...#
.....
.....
.....
#...#
`

const twoSquare = `#..#
.##.
.##.
#..#
`

const fiveSquare = `#.#.#
.....
#.#.#
.....
#.#.#
`

const thirtySquare = `#####
#####
#####
#####
#####
`

describe('2026/03', () => {
	it('part1 should return expected value for example case', async () => {
		const result = part1(oneSquare);
		expect(result).toBe(1);
	});

	it('part1 should return expected value for example case', async () => {
		const result = part1(twoSquare);
		expect(result).toBe(2);
	});

	it('part1 should return expected value for example case', async () => {
		const result = part1(fiveSquare);
		expect(result).toBe(5);
	});


	it('part1 should return expected value for example case', async () => {
		const result = part1(thirtySquare);
		expect(result).toBe(30);
	});

	it('part1 should return a number', async () => {
		const input = await getInput(import.meta.url);
		const result = part1(input);
		expect(result).toBe(283);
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
