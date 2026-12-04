import { getInput } from '../../utils/utils';


function buildPermutationsAndSolve(str: string): number {
	let permutations: Array<string> = []
	let chars: Array<string> = []
	let replacementCount = 0;

	for (let i = 0; i < str.length; i++) {
		const char = str.charAt(i)
		if (char != "?" && !chars.includes(char)) {
			chars.push(char)
		} else if (char == "?") {
			replacementCount++
		}
	}
	
	// only need to build permutations using characters that appear within the string
	for (const char of chars) {
		permutations.push(str.replace("?", char))
	}

	replacementCount--

	while (replacementCount > 0) {
		let updatedPermutations: Array<string> = []

		for (const permutation of permutations) {
			for (const char of chars) {
				updatedPermutations.push(permutation.replace("?", char))
			}
		}

		replacementCount--
		permutations = updatedPermutations
	}

	let minimum = Number.MAX_VALUE

	for(const permutation of permutations) {
		const min = bruteForce(permutation)
		if (min < minimum) {
			minimum = min
		}
	}

	return minimum
}

export function part1(input: string): unknown {
    let answer = 0
	const lines = input.trim().split('\n')

	for (let i = 0; i < lines.length; i++) {
		let line = lines[i];

		// able to trim all trailing illegible characters
		while (line.charAt(line.length - 1) == "?") {
			line = line.slice(0, line.length - 1)
		}

		const legibleLine = line.replaceAll("?", "")
		if (legibleLine.length == 0 || legibleLine.length == 1) {
			answer += 1
		} else {
			answer += buildPermutationsAndSolve(line)
		}
	}
	return answer;
}

function bruteForce(line: string) {
	let delta = 1
	
	for (let i = 0; i < line.length; i++) {
		for (let j = i; j < line.length && delta < line.length; j += delta) {
			if (line.charAt(i) != line.charAt(j) && !(line.charAt(i) == "?" || line.charAt(j) == "?")) {
				delta++;
				i = 0
				j = i;
			}
		}
	}
	return delta;
}

export function part2(input: string): unknown {
	// TODO: Implement Part 2 solution
    let answer = 0
	const lines = input.trim().split('\n')

	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		
	}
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
