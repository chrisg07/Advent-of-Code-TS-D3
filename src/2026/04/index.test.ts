import { describe, it, expect } from 'vitest';
import { part1, part2 } from './index';
import { getInput } from 'src/utils/utils';

const exampleInput = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???
`;

const testCases: Array<{instruction: string, cost: number}> = [
	{instruction: "rgbrgbrgbr", cost: 3},
	{instruction: "o??v", cost: 2},
	{instruction: "?rv", cost: 2},
	{instruction: "o??v???y", cost: 5},
	{instruction: "??bg?v??", cost: 4},
	{instruction: "??b?????", cost: 1},
	{instruction: "???", cost: 1},
	{instruction: "roygbvroygbvryygbv", cost: 18},
]

describe('2026/04', () => {

	for (const testCase of testCases) {
		it(`part1 should return expected value for ${testCase.instruction} case`, async () => {
			expectBarcodeCost(testCase.instruction, testCase.cost);
		});
	}

	it('part1 should return expected value for example case', async () => {
		const result = part1(exampleInput);
		expect(result).toBe(16);
	});

	it('part1 should return a number', async () => {
		const input = await getInput(import.meta.url);
		const result = part1(input);
		expect(result).toBeGreaterThan(7842)
		expect(result).not.toBe(7957)
		expect(result).toBe(7990);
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

function expectBarcodeCost(instruction: string, cost: number) {
	const result = part1(instruction + `
		`);
	expect(result).toBe(cost);
}

