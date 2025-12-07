import { GridHelper } from "src/utils/GridHelper";
import { getInput } from "../../utils/utils";

export function part1(input: string): unknown {
  let grid = new GridHelper(input, 1);
  const startingPoint = grid.getCells("S")[0];
  console.log(startingPoint);
  const cellsBelowStartingPoint = grid
    .getCells()
    .filter((cell) => cell.x === startingPoint.x && cell.y > startingPoint.y);
  for (const cell of cellsBelowStartingPoint) {
    if (cell.value != "^") {
      grid.cells[cell.y][cell.x].value = "|";
      break;
    }
  }

  const splitterCells = grid.getCells().filter((cell) => cell.value === "^");
  for (const cell of splitterCells) {
    const cellAbove = grid.cells[cell.y - 1][cell.x];
    if (cellAbove?.value === "|") {
      const westCell = grid.cells[cell.y][cell.x - 1];
      if (westCell) {
        grid.cells[cell.y][cell.x - 1].value = "|";
        const cellsBelow = grid
          .getCells()
          .filter((cell) => cell.x === westCell.x && cell.y > westCell.y);
        for (const cell of cellsBelow) {
          if (cell.value != "^") {
            grid.cells[cell.y][cell.x].value = "|";
          } else {
			break
		  }
        }
      }

      const eastCell = grid.cells[cell.y][cell.x + 1];
      if (eastCell) {
        grid.cells[cell.y][cell.x + 1].value = "|";
        const cellsBelow = grid
          .getCells()
          .filter((cell) => cell.x === eastCell.x && cell.y > eastCell.y);
        for (const cell of cellsBelow) {
          if (cell.value != "^") {
            grid.cells[cell.y][cell.x].value = "|";
          } else {
			break
		  }
        }
      }
    }
  }

  let answer = 0
  const splitters = grid.getCells("^")
  for (const splitter of splitters) {
	const cellAbove = grid.cells[splitter.y - 1][splitter.x];
    if (cellAbove?.value === "|") { answer++ }
  }

  return answer;
}

export function part2(input: string): unknown {
  // TODO: Implement Part 2 solution
  let answer = 0;
  const lines = input.trim().split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
  }
  return answer;
}

// Only run this block in Node.js
if (
  typeof process !== "undefined" &&
  process.release &&
  process.release.name === "node" &&
  typeof require !== "undefined" &&
  require.main === module
) {
  (async () => {
    const { resolve } = await import("node:path");
    const input = await getInput(import.meta.url);
    console.log("Part 1:", part1(input));
    console.log("Part 2:", part2(input));
  })();
}
