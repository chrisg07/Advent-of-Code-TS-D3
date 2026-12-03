import { getInput } from '../../utils/utils';

export function part1(input: string): unknown {
    let answer = 0
	const lines = input.trim().split('\n')

	const trees: Array<{x: number, y: number}> = []
	for (let y = 0; y < lines.length; y++) {
		const line = lines[y];

		for (let x = 0; x < line.length; x++) {
			if (line.charAt(x) == '#') {
				trees.push({x, y})
			}
		}
		
	}

	const squares: Array<{
		topLeftTree: {x: number, y: number},
		topRightTree: {x: number, y: number},
		bottomLeftTree: {x: number, y: number},
		bottomRightTree: {x: number, y: number},
	}> = []

	// console.log("Trees", trees);
	
	trees.forEach(topLeftTree => {
		const treesOnSameRow = trees.filter(xTree => xTree.y == topLeftTree.y)
		treesOnSameRow.forEach(topRightTree => {
			
			if (topLeftTree != topRightTree) {
				if (topLeftTree.x < topRightTree.x) {
					// console.log("Trees found on same row: ", topLeftTree, topRightTree);

					const treesOnLeftEdge = trees.filter(leftEdgeTree => leftEdgeTree.x == topLeftTree.x)
					treesOnLeftEdge.forEach(bottomLeftTree => {
						if (bottomLeftTree != topLeftTree) {
							// console.log("Found trees in same column: ", topLeftTree, bottomLeftTree);
							
							const treesOnRightEdge = trees.filter(rightEdgeTree => rightEdgeTree.x == topRightTree.x)
							treesOnRightEdge.forEach(bottomRightTree => {
								if (bottomRightTree != topRightTree) {
									const validTopEdge = topLeftTree.x < topRightTree.x;
									const validBottomEdge = bottomLeftTree.x < bottomRightTree.x && bottomLeftTree.y == bottomRightTree.y;
									const validLeftEdge = topLeftTree.y < bottomLeftTree.y;
									const validRightEdge = topRightTree.y < bottomRightTree.y;
									const validRectangle = validTopEdge && validBottomEdge && validLeftEdge && validRightEdge
									
									if (validRectangle) {

										const topEdgeLength = topRightTree.x - topLeftTree.x
										const bottomEdgeLength = bottomRightTree.x - bottomLeftTree.x
										const leftEdgeLength = bottomLeftTree.y - topLeftTree.y
										const rightEdgeLength = bottomRightTree.y - topRightTree.y

										const validSquare = topEdgeLength == bottomEdgeLength && leftEdgeLength == rightEdgeLength && topEdgeLength == leftEdgeLength
										if (validSquare) {

											// console.log("valid square: ", topLeftTree, topRightTree, bottomLeftTree, bottomRightTree);
											const square = {topLeftTree, topRightTree, bottomLeftTree, bottomRightTree};

											let alreadyFound = false;
											for (const alreadyFoundSquare of squares) {
												const sameTopLeft = Object.is(alreadyFoundSquare.topLeftTree, square.topLeftTree);
												const sameTopRight = Object.is(alreadyFoundSquare.topRightTree, square.topRightTree);
												const sameBottomLeft = Object.is(alreadyFoundSquare.bottomLeftTree, square.bottomLeftTree);
												const sameBottomRight = Object.is(alreadyFoundSquare.bottomRightTree, square.bottomRightTree);
												if (sameTopLeft && sameTopRight && sameBottomLeft && sameBottomRight) {
													alreadyFound = true
													break
												}
											}

											if (!alreadyFound) {
												squares.push(square)
											}
										}
									}
									
								}
							});
						}
					});

				}
			}
			
		});
	});
	
	return squares.length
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
