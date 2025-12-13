import { getInput } from '../../utils/utils';

export function part1(input: string): unknown {
	const lines = input.trim().split('\n')
	const pairs = lines.map(line => line.split(",").map(Number))

	console.log(pairs);
	
	let maxRectangleArea = 0
	for (let i = 0; i < pairs.length; i++) {
		const corner1 = pairs[i];
		for (let j = i + 1; j < pairs.length; j++) {
			const corner2 = pairs[j];
			// console.log("Comparing corners: ", corner1, corner2);
			
			let width = 0
			if (corner1[0] > corner2[0]) {
				width = Math.abs(corner1[0] - corner2[0]) + 1
			} else {
				width = Math.abs(corner2[0] - corner1[0]) + 1
			}

			let height = 0
			if (corner1[1] > corner2[1]) {
				height = Math.abs(corner1[1] - corner2[1]) + 1
			} else {
				height = Math.abs(corner2[1] - corner1[1]) + 1
			}

			const area = width * height
			// console.log("Calculated rectange with area of: ", area);
			
			if (area > maxRectangleArea) maxRectangleArea = area
		}
		
	}
	return maxRectangleArea;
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
