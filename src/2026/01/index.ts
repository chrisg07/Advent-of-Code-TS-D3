import { getInput } from '../../utils/utils';

export function part1(input: string): unknown {
    let answer = 0
	const lines = input.trim().split('\n')
	let map: Record<string, number> = {};
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		if (map[line]) {
			map[line]++
		} else {
			map[line] = 1
		}
	}


	let topThree = Object.entries(map).sort((a, b) => { return b[1] - a[1]})
	answer = Number(topThree[0][0]) * Number(topThree[1][0]) * Number(topThree[2][0])
	
	return answer
}

export function part2(input: string): unknown {
    let answer = 0
	const lines = input.trim().split('\n')
	let map: Record<string, number> = {};
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		if (map[line]) {
			map[line]++
		} else {
			map[line] = 1
		}
	}


	let bottomThree = Object.entries(map).sort((a, b) => { return a[1] - b[1]})
	answer = Number(bottomThree[0][0]) * Number(bottomThree[1][0]) * Number(bottomThree[2][0])
	return answer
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
