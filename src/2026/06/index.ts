import { getInput } from '../../utils/utils';

// {
//   "nodes": [
//     {
//       "id": 1,
//       "name": "A"
//     },
//     {
//       "id": 2,
//       "name": "B"
//     },
//   ],
//   "links": [
//     {
//       "source": 1,
//       "target": 2
//     },
//     {
//       "source": 1,
//       "target": 5
//     },
//   ]
// }

type Node = {
	id: number;
	name: string;
};
type Link = {
	source: number;
	target: number;
};

export function part1(input: string): {nodes: Node[], links: Link[]} {
    let answer = 0
	const lines = input.trim().split('\n')

	let nodes: Node[] = []
	let links: Link[] = []

	
	for (let i = 0; i < lines.length; i++) {
		const line = lines[i];
		const parts = line.split("-")
		const source = Number(parts[0])
		let targets: number[] = []

		if (parts[1].includes(",")) {
			targets = parts[1].split(",").map(value => Number(value))
		} else {
			targets = [Number(parts[1])]
		}
		

		nodes.push({
			id: source,
			name: source + ""
		})

		targets.forEach(target => {
			links.push({source, target})
			nodes.push({
				id: target,
				name: target + ""
			})
		})
		
	}
	
	// console.table(nodes);
	// console.table(links)

	return {nodes,  links};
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
