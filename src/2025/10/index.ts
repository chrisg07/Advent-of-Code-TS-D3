import { getInput } from "../../utils/utils";

export function part1(input: string): unknown {
  let answer = 0;
  const lines = input.trim().split("\n");

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const parts = line.split(" ");
    const indicatorLightDiagram = parts[0].substring(1, line.indexOf("]"));
    const wiringSchematics = parts
      .slice(1, parts.length - 1)
      .map((schematic) => schematic.substring(1, schematic.length - 1))
      .map((schematic) => schematic.split(","))
      .map((schematic) => schematic.map(Number));
    const joltages = parts[parts.length - 1].substring(
      1,
      parts[parts.length - 1].length - 1
    );
    // console.log(indicatorLightDiagram, wiringSchematics, joltages);

    let memo: { [key: string]: number[][] } = {};
    let indicatorLights = indicatorLightDiagram
      .split("")
      .map((_) => ".")
      .join("");

    for (const schematic of wiringSchematics) {
      // apply schematic to current state of indicator lights

      let lights = indicatorLights.split("");
      // console.log("Indicator lights before being updated: ", lights);

      const updatedIndicatorLights = lights
        .map((value, index) => {
          if (schematic.includes(index)) {
            if (value === ".") return "#";
            if (value === "#") return ".";
          } else {
            return value;
          }
        })
        .join("");
      memo[updatedIndicatorLights] = [schematic];
    }

    // for (let [key, value] of Object.entries(memo)) {
    //   for (const schematic of wiringSchematics) {
    //     const updatedIndicatorLights = key.split("")
    //       .map((value, index) => {
    //         if (schematic.includes(index)) {
    //           if (value === ".") return "#";
    //           if (value === "#") return ".";
    //         } else {
    //           return value;
    //         }
    //       })
    //       .join("");
    //     memo[updatedIndicatorLights] = [...value, schematic];
    //   }
    // }
    // let loopCount = 0;
    while (!Object.keys(memo).includes(indicatorLightDiagram)) {
      for (const [key, value] of Object.entries(memo)) {
        for (const schematic of wiringSchematics) {
          let lights = key.split("");
          const updatedIndicatorLights = lights
            .map((value, index) => {
              if (schematic.includes(index)) {
                if (value === ".") return "#";
                if (value === "#") return ".";
              } else {
                return value;
              }
            })
            .join("");
          memo[updatedIndicatorLights] = [...value, schematic];
          //   if (!memo[updatedIndicatorLights]) {
          //     memo[updatedIndicatorLights] = [...value, schematic];
          //   } else if (memo[updatedIndicatorLights].length >= value.length + 1) {
          //     memo[updatedIndicatorLights] = [...value, schematic];
          //   }
        }
      }
    }
    // console.log(memo);

    answer += memo[indicatorLightDiagram].length;
  }
  return answer;
}

export function part2(input: string): unknown {
  let answer = 0;
  const lines = input.trim().split("\n");

  for (let i = 0; i < lines.length; i++) {
    console.log("Solving line: ", i);

    const line = lines[i];
    const parts = line.split(" ");
    // const indicatorLightDiagram = parts[0].substring(1, line.indexOf("]"));
    const wiringSchematics = parts
      .slice(1, parts.length - 1)
      .map((schematic) => schematic.substring(1, schematic.length - 1))
      .map((schematic) => schematic.split(","))
      .map((schematic) => schematic.map(Number));
    const joltages = parts[parts.length - 1]
      .substring(1, parts[parts.length - 1].length - 1)
      .split(",")
      .map(Number);

    const finalJoltageKey = joltages
      .map((joltage) => joltage.toString())
      .join("-");
    const finalJoltageSum = joltages.reduce((acc, val) => acc + val);
    // console.log("Looking for joltages: ", finalJoltageKey);

    let memo: { [key: string]: number } = {};

    for (const schematic of wiringSchematics) {
      let startingJoltages = joltages.map((_) => 0);
      // console.log("schematic: ", schematic, startingJoltages);

      let updatedJoltages2 = startingJoltages;
      startingJoltages.forEach((value, index) => {
        if (schematic.includes(index)) {
          updatedJoltages2[index]++;
        }
      });
      const updatedJoltages = updatedJoltages2
        .map((joltage) => joltage.toString())
        .join("-");
      // console.log(updatedJoltages);

      memo[updatedJoltages] = 1;
    }

    // console.log(memo);

    while (!Object.keys(memo).includes(finalJoltageKey)) {
      applyJoltages: for (const [key, value] of Object.entries(memo)) {
        const joltageSum = getJoltageSum(key)
        if (joltageSum > finalJoltageSum) {
          delete memo[key]
          continue
        }
        console.log("applying joltages: ", key);
        // console.time("ApplyVoltages")
        
        for (const [key2, value2] of Object.entries(memo)) {
          if (value + value2 > finalJoltageSum) {
            
            continue
          }
          let startingJoltages = key.split("-").map(Number);
          const startingJoltageSum = startingJoltages.reduce(
            (acc, val) => acc + val
          );
          const joltagesToAdd = key2.split("-").map(Number);
          const joltagesToAddSum = joltagesToAdd.reduce(
            (acc, val) => acc + val
          );

          if (startingJoltageSum + joltagesToAddSum > finalJoltageSum) {
              continue applyJoltages
          }

          for (let i = 0; i < startingJoltages.length; i++) {
            const startingJoltage = startingJoltages[i];
            const joltageToAdd = joltagesToAdd[i]
            const finalJoltage = joltages[i];

            if (startingJoltage > finalJoltage) {
              delete memo[key];
              continue
            }

            if (joltageToAdd > finalJoltage) {
              delete memo[key2]
              continue
            }
          }
          // console.log("schematic: ", schematic, startingJoltages);

          let updatedJoltages2 = startingJoltages;
          startingJoltages.forEach((value, index) => {
            const joltageToAdd = joltagesToAdd[index]
            updatedJoltages2[index] = value + joltageToAdd
          });
          const updatedJoltages = updatedJoltages2
            .map((joltage) => joltage.toString())
            .join("-");
          // console.log(updatedJoltages);

          if (!memo[updatedJoltages] && finalJoltageSum > value + value2) {
            memo[updatedJoltages] = value + value2;
            let scale = 2
            let scaledJoltages = splitJoltages(updatedJoltages).map(joltage => joltage * scale)
            let scaledJoltageKey = scaledJoltages.map(joltage => joltage.toString()).join("-")
            while (!memo[scaledJoltageKey] && finalJoltageSum > value + (value2 * scale)) {
              scaledJoltages = splitJoltages(updatedJoltages).map(joltage => joltage * scale)
              scaledJoltageKey = scaledJoltages.map(joltage => joltage.toString()).join("-")
              memo[scaledJoltageKey] = value + (value2 * scale)
              scale++
            }
          } else if (memo[updatedJoltages] >= value + value2  && finalJoltageSum > value + value2) {
            memo[updatedJoltages] = value + value2;
            let scale = 2
            let scaledJoltages = splitJoltages(updatedJoltages).map(joltage => joltage * scale)
            let scaledJoltageKey = scaledJoltages.map(joltage => joltage.toString()).join("-")
            while (!memo[scaledJoltageKey] && finalJoltageSum > value + (value2 * scale)) {
              scaledJoltages = splitJoltages(updatedJoltages).map(joltage => joltage * scale)
              scaledJoltageKey = scaledJoltages.map(joltage => joltage.toString()).join("-")
              memo[scaledJoltageKey] = value + (value2 * scale)
              scale++
            }
          }
          // memo[updatedJoltages] = [...value, schematic];
        }
        // console.log(memo);
                // console.timeEnd("ApplyVoltages")

      }
    }
    // console.log(memo);

    answer += memo[finalJoltageKey];
  }
  return answer;
}

function getJoltageSum(joltageKey: string): number {
  return joltageKey.split("-").map(Number).reduce((acc, val) => acc + val)
}
function splitJoltages(joltageKey: string): number[] {
  return joltageKey.split("-").map(Number)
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
