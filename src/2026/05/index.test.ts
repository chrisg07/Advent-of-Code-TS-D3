import { describe, it, expect } from 'vitest';
import { calculateOctal, calculatePresses, part1, part2 } from './index';
import { getInput } from 'src/utils/utils';

const exampleInput = `[9] [*9] [/2] [1->9] [oct] [bksp]
`;

const testCases: Array<{instruction: string[], cost: number}> = [
	{instruction: ["9", "oct", "bksp"], cost: 1},
	{instruction: ["9", "/2", "/2"], cost: 2},
]

function expectMicrowave(instruction: string[], cost: number) {
	const result = calculatePresses(instruction);
	expect(result).toBe(cost);
}

describe('2026/05', () => {
	// for (const testCase of testCases) {
	// 	it(`part1 should return expected value for ${testCase.instruction} case`, async () => {
	// 		expectMicrowave(testCase.instruction, testCase.cost);
	// 	});
	// }

	// it('part1 should return expected value for octal case', async () => {
	// 	let result = calculateOctal(125)
	// 	expect(result).toBe(175)
	// 	result = calculateOctal(123)
	// 	expect(result).toBe(173)
	// 	result = calculateOctal(173)
	// 	expect(result).toBe(255)
	// 	result = calculateOctal(5)
	// 	expect(result).toBe(5)
	// 	result = calculateOctal(900)
	// 	expect(result).toBe(1604)
	// });

	// it('part1 should return expected value for example case', async () => {
	// 	const result = part1(exampleInput);
	// 	expect(result).toBe(4268);
	// });

	// it('part1 should return a number', async () => {
	// 	const input = await getInput(import.meta.url);
	// 	const result = part1(input);
	// 	expect(result).toBeGreaterThan(12721);
	// 	expect(result).toBe(23055);
	// });

	it('part2 should return expected value for example case', async () => {
		const result = part2(exampleInput);
		expect(result).toBe(35332647);
	});
	
	// it('part2 should return a number', async () => {
	// 	const input = await getInput(import.meta.url);
	// 	const result = part2(input);
	// 	expect(result).toBe(0);
	// });
});
