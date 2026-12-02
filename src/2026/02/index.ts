import { getInput } from '../../utils/utils';

const key = 'roygbv'

export function part1(input: string): unknown {
	// TODO: Implement Part 1 solution
    let answer = 0
	const lines = input.trim().split('\n')

		const line = lines[0];
		if (line) {
			answer += key.indexOf(line.charAt(0))
			for (let i = 0; i < line.length - 1; i++) {
				let charA = line.charAt(i)
				let charB = line.charAt(i + 1)
				let offset = getDistance(charA, charB)
				answer += offset
			}
		}
	return answer;
}

function getDistance(charA: string, charB: string): number {
	
	if (charA == charB) return 6
	else {
		let indexA = key.indexOf(charA)
		let indexB = key.indexOf(charB)

		console.log("caluclating: ", indexA, indexB);
		let distance = 0
		if (indexA < indexB) {
			distance = indexB - indexA;
		} else {
			distance = (6 - indexA) + indexB;
		}
		console.log("Traveled a distance of: ", distance, " from ", charA, charB);
		
		return distance
	}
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
