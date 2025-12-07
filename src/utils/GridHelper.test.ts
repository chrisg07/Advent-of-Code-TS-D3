import { describe, it, expect } from 'vitest';
import { GridHelper } from './GridHelper';

const exampleInput = `..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.
`;

const expandedNeighborRangeInput = `.....
.....
..@..
.....
.....
`;

const expandedNeighborRangeRectangleInput = `
.......
.......
...@...
.......
.......
`;

describe('Grid helper', () => {
	it('should be able to return a string representation of the cells of the grid', async () => {
		const grid = new GridHelper(exampleInput, 1);
        expect(grid.getGrid()).toEqual(exampleInput)
	});

    it('should be able to return the number of characters matching a value in the grid', async () => {
		const grid = new GridHelper(exampleInput, 1);
        expect(grid.getCount("@")).toEqual(71)
	});

    it('should be able to return the number of neighbors within a configurable range of a cell', async () => {
		const grid = new GridHelper(expandedNeighborRangeInput, 1);
        const cell = grid.cells.filter(cell => cell.value === '@')[0]
        expect(cell.neighbors.length).toBe(8)
	});

    it('should be able to return the number of neighbors within a configurable range of a cell', async () => {
		const grid = new GridHelper(expandedNeighborRangeRectangleInput, 2);
        const cell = grid.cells.filter(cell => cell.value === '@')[0]
        expect(cell.neighbors.length).toBe(24)
	});

    it('should track the x and y coordinates of cells', async () => {
		const grid = new GridHelper(expandedNeighborRangeRectangleInput, 1);
        const cell = grid.cells.filter(cell => cell.value === '@')[0]
        expect(cell.x).toBe(3)
        expect(cell.y).toBe(2)
	});
});
