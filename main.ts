import { readFileSync } from "node:fs";

const data = readFileSync(process.argv[2]);
if (data.length === 0) process.exit(0);

const lines: Buffer[] = [];
let start = 0;
for (let i = 0; i < data.length; i++) {
  if (data[i] === 10) {
    lines.push(data.subarray(start, i));
    start = i + 1;
  }
}
if (start < data.length) lines.push(data.subarray(start));

const newline = Buffer.from([10]);
const parts: Buffer[] = [];
for (let i = lines.length - 1; i >= 0; i--) {
  parts.push(lines[i], newline);
}
process.stdout.write(Buffer.concat(parts));
