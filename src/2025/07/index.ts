import { Cell, GridHelper } from "src/utils/GridHelper";
import { getInput } from "../../utils/utils";

export function part1(input: string): unknown {
  let grid = new GridHelper(input, 1);
  const startingPoint = grid.getCells("S")[0];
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
        updateCellsBelowToBeBeams(grid, westCell);
      }

      const eastCell = grid.cells[cell.y][cell.x + 1];
      if (eastCell) {
        grid.cells[cell.y][cell.x + 1].value = "|";
        updateCellsBelowToBeBeams(grid, eastCell);
      }
    }
  }

  let answer = 0;
  const splitters = grid.getCells("^");
  for (const splitter of splitters) {
    const cellAbove = grid.cells[splitter.y - 1][splitter.x];
    if (cellAbove?.value === "|") {
      answer++;
    }
  }

  return answer;
}

function updateCellsBelowToBeBeams(
  grid: GridHelper,
  startingCell: Cell
): Cell | undefined {
  const cellsBelow = grid
    .getCells()
    .filter((cell) => cell.x === startingCell.x && cell.y > startingCell.y);
  for (const cell of cellsBelow) {
    if (cell.value != "^") {
      grid.cells[cell.y][cell.x].value = "|";
    } else {
      return cell;
    }
  }
}

export function part2(input: string): unknown {
  let grid = new GridHelper(input, 1);
  const startingPoint = grid.getCells("S")[0];
  const height = input.split("\n").length;
  let graph: { [key: string]: { cell: Cell; encountersBeam: boolean } } = {};

  const cellsBelowStartingPoint = grid
    .getCells()
    .filter((cell) => cell.x === startingPoint.x && cell.y > startingPoint.y);
  for (const cell of cellsBelowStartingPoint) {
    if (cell.value != "^") {
      grid.cells[cell.y][cell.x].value = "|";
    } else {
      const splitterId = cell.x.toString() + "-" + cell.y.toString();
      graph[splitterId] = { cell, encountersBeam: true };
      graph[splitterId].cell.neighbors = [];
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
        const splitterEncountered = updateCellsBelowToBeBeams(grid, westCell);
        if (splitterEncountered) {
          const splitterId =
            splitterEncountered.x.toString() +
            "-" +
            splitterEncountered.y.toString();
          graph[splitterId] = {
            cell: splitterEncountered,
            encountersBeam: true,
          };
          graph[splitterId].cell.neighbors = [];

          const originCellId = cell.x.toString() + "-" + cell.y.toString();
          graph[originCellId].cell.neighbors.push(splitterId);
        } else {
                    // fell through bottom, add neighbor node for bottom of graph
          const bottomNodeId =
            (cell.x - 1).toString() + "-" + height.toString();
          const bottomCell = {
            value: "^",
            neighbors: [],
            x: cell.x - 1,
            y: height,
          };
          graph[bottomNodeId] = {
            cell: bottomCell,
            encountersBeam: true,
          };
          graph[bottomNodeId].cell.neighbors = [];
          const originCellId = cell.x.toString() + "-" + cell.y.toString();
          graph[originCellId].cell.neighbors.push(bottomNodeId);
        }
      }

      const eastCell = grid.cells[cell.y][cell.x + 1];
      if (eastCell) {
        grid.cells[cell.y][cell.x + 1].value = "|";
        const splitterEncountered = updateCellsBelowToBeBeams(grid, eastCell);
        if (splitterEncountered) {
          const splitterId =
            splitterEncountered.x.toString() +
            "-" +
            splitterEncountered.y.toString();
          graph[splitterId] = {
            cell: splitterEncountered,
            encountersBeam: true,
          };
          graph[splitterId].cell.neighbors = [];
          const originCellId = cell.x.toString() + "-" + cell.y.toString();
          graph[originCellId].cell.neighbors.push(splitterId);
        } else {
          // fell through bottom, add neighbor node for bottom of graph
          const bottomNodeId =
            (cell.x + 1).toString() + "-" + height.toString();
          const bottomCell = {
            value: "^",
            neighbors: [],
            x: cell.x + 1,
            y: height,
          };
          graph[bottomNodeId] = {
            cell: bottomCell,
            encountersBeam: true,
          };
          graph[bottomNodeId].cell.neighbors = [];
          const originCellId = cell.x.toString() + "-" + cell.y.toString();
          graph[originCellId].cell.neighbors.push(bottomNodeId);
        }
      }
    }
  }

  // console.log(graph);

  // for (const [id, vertex] of Object.entries(graph)) {
  //   console.log(
  //     "Graph has vertex at: ",
  //     id,
  //     " with neighors: ",
  //     vertex.cell.neighbors
  //   );
  // }

  const startingSplitterId = Object.entries(graph)[0][0];
  let routes = dfs(startingSplitterId, graph, height);
  return routes;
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

let memo: {[key: string]: number} = {}

function dfs(startingSplitterId: string, graph: { [key: string]: { cell: Cell; encountersBeam: boolean; }; }, height: number) {
  const stack: string[] = [startingSplitterId];
  // const visited = new Set<string>();
  let routes = 0;
  while (stack.length > 0) {
    const currentNode = stack.pop();
    if (!currentNode) continue;
    // visited.add(currentNode);
    // console.log("Visiting: ", currentNode);
    const neighbors = graph[currentNode].cell.neighbors;
    const cellY = Number(currentNode.split("-")[1]);
    // routes += 2
    if (cellY === height) routes++;
    for (const neighbor of neighbors) {

      // if (!visited.has(neighbor)) {
      // console.log("Adding neighbor to stack: ", neighbor);
      // stack.push(neighbor);
      if (memo[neighbor]) {
        routes += memo[neighbor]
      } else {
        memo[neighbor] = dfs(neighbor, graph, height)
        routes += memo[neighbor]
      }
      // }
    }
  }
  return routes;
}

