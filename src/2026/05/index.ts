import { getInput } from '../../utils/utils';

export function part1(input: string): unknown {
    let answer = 0
	const lines = input.trim().split('\n')

	for (const line of lines) {
		const instructions = line.substring(1, line.length - 1).split("] [");
		
		const buttonPresses: string[][] = []
		for (const instruction of instructions) {
			for (let i = 0; i < instructions.length; i++) {
				for (let j = 0; j < instructions.length; j++) {
					buttonPresses.push([instruction, instructions[i], instructions[j]])
				}
			}
		}

		let values: number[] = []
		for (const presses of buttonPresses) {
			let result = 0
			result = calculatePresses(presses);
			values.push(result)
		}
		
		const distinctValues = new Set(values)
		distinctValues.forEach(value => answer += value)
	}

	return answer;
}

export function calculateOctal(decimal: number): number {
	let octal = ""
	let remainder = decimal
	let exponent = 1

	while (remainder >= Math.pow(8, exponent)) {
		exponent++
	}

	while (exponent > 0) {
		const multiple = Math.floor(remainder / Math.pow(8, exponent - 1))
		remainder -= Math.pow(8, exponent - 1) * multiple
		octal += multiple
		exponent--
	}

	if (remainder != 0) {
		return Number(octal + remainder)
	} else {
		return Number(octal)
	}
}

export function calculatePresses(presses: string[]) {
	let result = 0

	for (const press of presses) {
		const isNumber = isBaseNumber(press);
		const isDivision = press.includes("/");
		const isMultiplication = press.includes("*");
		const isReplacement = press.includes("->");
		const isBackspace = press == "bksp";

		if (isNumber) {
			result = Number(result + "" + press);
		} else if (isDivision) {
			const divisor = Number(press.substring(1));
			result = Math.floor(result / divisor);
		} else if (isMultiplication) {
			const multiplier = Number(press.substring(1));
			result *= multiplier;
		} else if (isReplacement) {
			const from = press.split("->")[0];
			const to = press.split("->")[1];
			result = Number((result + "").replaceAll(from, to));
		} else if (isBackspace) {
			let resultStr = result + "";
			if (resultStr.length > 1) {
				result = Number(resultStr.substring(0, resultStr.length - 1));
			} else {
				result = 0;
			}
		} else if (press == "oct") {
			result = calculateOctal(result)
		}
	}

	return result;
}

function isBaseNumber(instruction: string): unknown {
	return instruction != "oct" && instruction != "bksp" && !instruction.includes("*") && !instruction.includes("/") && !instruction.includes("->");
}

export function part2(input: string): unknown {
    let answer = 0
	const lines = input.trim().split('\n')
	let map: Record<string, number> = {}

	for (const line of lines) {
		const instructions = line.substring(1, line.length - 1).split("] [");
		
		for (const instruction of instructions) {
			if (!(instruction == 'bksp' || instruction == 'oct' || instruction.includes("/") || instruction.includes("*"))) {
				const result = calculatePresses([instruction]);
				map[instruction] = result
			}
		}

		for (let i = 0; i < 10; i++) {
				Object.entries(map).forEach((entry) => {
					for (const instruction of instructions) {
						const key = entry[0];
						const value = entry[1];

						// if value is already 0 we don't need to add backspace or octet instructions or division
						if (value == 0 && (instruction == 'bksp' || instruction == 'oct' || instruction.includes("/") || instruction.includes("*"))) {

						} else if (instruction.includes('->') && !(value + "").includes(instruction.charAt(0))) {

						} else if (value <= 9999) {
							map[key + "|" + instruction] = calculatePresses([entry[1] + "", instruction])
						}
					}
				})
		}
		
		// console.table(map);
	}

	const values = Object.values(map)
	const distinctValues = new Set(values)
	distinctValues.forEach(value => {
		if (value <= 9999) answer += value
	})
	return answer;
}

// Only run this block in Node.js
if (typeof process !== 'undefined' && process.release && process.release.name === 'node' && typeof require !== 'undefined' && require.main === module) {
  (async () => {
	const { resolve } = await import('node:path');
	const input = await getInput(import.meta.url);
	console.log('Part 1:', part1(input));
	console.log('Part 2:', part2(input));
  })();
}
