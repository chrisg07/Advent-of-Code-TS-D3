import { getInput } from "../../utils/utils";

export function part1(input: string): unknown {
  let answer = 0;
  const lines = input.trim().split("\n");
  const banks = lines.map((line) => line.split("").map(Number));
  const bankTotals: number[][] = [];

  for (let index = 0; index < banks.length; index++) {
    const bank = banks[index];
    bankTotals[index] = [];
    for (let i = 0; i < bank.length - 1; i++) {
      const leftBattery = bank[i];
      for (let j = i + 1; j < bank.length; j++) {
        const rightBattery = bank[j];
        const total = [leftBattery + "" + rightBattery + ""].map(Number)[0];
        bankTotals[index].push(total);
      }
    }
  }
  const maxTotals = bankTotals
    .map((totals) => totals.sort((a, b) => b - a))
    .map((totals) => totals[0]);
  answer = maxTotals.reduce((acc, val) => acc + val);

  return answer;
}

export function part2(input: string): unknown {
  console.time("2025 Day 3 Part 2");
  let answer = 0;
  const lines = input.trim().split("\n");
  const banks = lines.map((line) =>
    line.split("").map((digit, index) => [Number(digit), index])
  );

  for (const bank of banks) {
    let maxBank: number[][] = [];
    // console.log(bank);
    for (let i = bank.length - 1; i >= 0; i--) {
      const battery = bank[i]
      if (maxBank.length < 12) {
        maxBank.unshift(battery);
      } else {
        // don't need to start from left of string, can start from right most index in maxBank
        let maxBankPossibilities: number[][][] = [];

        for (let j = 0; j < maxBank.length; j++) {
          const possibleMaxBank = [...maxBank.slice(0, j), ...maxBank.slice(j + 1)]
          maxBankPossibilities.push(possibleMaxBank)
        }

        const maxBankPossibilitiesStrings = maxBankPossibilities.map(bank => bank.map(battery => battery[0])).map(value => value.toString())
        const maxBankPossibilitiesValues = maxBankPossibilitiesStrings.map(arr => Number(arr.split(",").join(""))).sort((a, b) => b - a)
        const maxBankPossible = maxBankPossibilitiesValues[0].toString().split("").map(val => [Number(val), 0])
        console.log(maxBankPossible);
        
          
          if (battery[0] >= maxBank[0][0]) {
            
            maxBank = [battery, ...maxBankPossible]
            maxBank.unshift(battery)
          }
      }
      
      // build from left to right
      // if length is 12
      // going from left to right find the first occurence of number that is less than the candidate number, replace that number
      // number must be greater than or equal to the left most number
    }
      const value = Number(maxBank.map(pair => pair[0].toString()).join(""))
      console.log("Max bank value is: ", value);
      
      answer += value
  }
  console.timeEnd("2025 Day 3 Part 2");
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
