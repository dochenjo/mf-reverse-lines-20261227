import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const fileName = readdirSync("/input")[0];
const inputText = readFileSync("/input/" + fileName, "utf8");
const inputLines = inputText.split("\n");
if (inputLines[inputLines.length - 1] === "") {
  inputLines.pop();
}
const outputText = inputLines.map(function (inputLine) {
  return [...inputLine].reverse().join("") + "\n";
}).join("");
writeFileSync("/output/" + fileName.slice(0, -3) + ".out", outputText);
