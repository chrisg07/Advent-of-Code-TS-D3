import { getInput } from '../../utils/utils';

export function part1(input: string): unknown {
    let answer = 0
	const lines = input.trim().split('\n')

	const trees = getTrees(lines);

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

function getTrees(lines: string[]): Array<{x: number, y: number}> {3
	const trees: Array<{x: number, y: number}> = []

	for (let y = 0; y < lines.length; y++) {
		const line = lines[y];

		for (let x = 0; x < line.length; x++) {
			if (line.charAt(x) == '#') {
				trees.push({ x, y });
			}
		}
	}

	return trees
}

export function part2(input: string): unknown {
    let answer = 0
	const lines = input.trim().split('\n')
	const trees = getTrees(lines);

	for (const treeA of trees) {
		for (const treeB of trees) {
			if (treeA.x <= treeB.x && treeA.y < treeB.y && !Object.is(treeA, treeB)) {
				const vector = {deltaX: treeB.x - treeA.x, deltaY: treeB.y - treeA.y}
				// console.log("Comparing trees with vector: ", vector);
				
				const rotated90Vector = {deltaX: vector.deltaY * -1, deltaY: vector.deltaX}
				const treeC = {x: treeB.x + rotated90Vector.deltaX, y: treeB.y + rotated90Vector.deltaY}
				// console.log("Looking for third tree at: ", treeC);
				

				trees.forEach(tree => {
					if (tree.x == treeC.x && tree.y == treeC.y) {
						// console.log("Found matching third tree: ", treeC);
						const rotated180Vector = {deltaX: rotated90Vector.deltaX * -1, deltaY: rotated90Vector.deltaY * -1}

						const treeD = {x: treeA.x + rotated90Vector.deltaX, y: treeA.y + rotated90Vector.deltaY}
						// console.log("Looking for fourth tree at: ", treeD);

						trees.forEach(tree => {
							if (tree.x == treeD.x && tree.y == treeD.y) {
								// console.log("Found matching fourth tree");
								// console.log("Path: ", treeA, treeB, treeC, treeD);
								
								answer++
							}
						});
					}
				});
				
			}
		}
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
