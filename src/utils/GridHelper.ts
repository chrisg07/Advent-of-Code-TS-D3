export type Cell = {
  value: string;
  neighbors: string[];
  x: number;
  y: number;
};

export class GridHelper {
  public cells: { value: string; neighbors: string[], x: number, y: number}[][] = [];
  private width;

  constructor(input: string, neighborRange: number) {
    this.width = input.split("\n")[0].length;
    const lines = input.trim().split("\n");
    const cells: string[][] = lines.map((line) => line.split(""));
    const leftBound = neighborRange * -1;

    let neighborOffsets: [number, number][] = [];
    for (let x = leftBound; x <= neighborRange; x++) {
      for (let y = leftBound; y <= neighborRange; y++) {
        if (x != 0 || y != 0) {
          const neighborOffset: [number, number] = [x, y];
          neighborOffsets.push(neighborOffset);
        }
      }
    }

    for (let y = 0; y < cells.length; y++) {
      this.cells.push([])
      for (let x = 0; x < cells[y].length; x++) {
        const value = cells[y][x];

        let neighbors: string[] = [];
        for (const offset of neighborOffsets) {
          const neighborX = x + offset[0];
          const neighborY = y + offset[1];

          if (
            neighborX >= 0 &&
            neighborX < cells[neighborY]?.length &&
            neighborY >= 0 &&
            neighborY < cells.length
          ) {
            const neighboringCell = cells[neighborY][neighborX];
            neighbors.push(neighboringCell);
          }
        }
        this.cells[y][x] = { value, neighbors, x, y};
      }
    }
  }

  public getGrid(): string {
    let grid = "";
    let lines = 0;
    for (const row of this.cells) {
      for (const cell of row) {
        grid += cell.value;
        if (grid.length != 0 && (grid.length - lines) % this.width === 0) {
          grid += "\n";
          lines++;
        }
      }
    }
    return grid;
  }

  public getCount(char: string): number {
    let count = 0;
    for (const row of this.cells) {
      for (const cell of row) {
        if (cell.value === char) count++;
      }
    }
    return count;
  }

  // returns all cells if no char value is provided
  public getCells(char?: string): Cell[] {
    if (!char) {
      return this.cells.flat()
    }
    let matchingCells = []

    for (const row of this.cells) {
      for (const cell of row) {
        if (cell.value === char) matchingCells.push(cell)
      }
    }

    return matchingCells
  }
}
