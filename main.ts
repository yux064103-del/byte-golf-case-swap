import fs from "node:fs";
const src=process.env.MAKEFUN_INPUT_DIR||"/input";
const dst=process.env.MAKEFUN_OUTPUT_DIR||"/output";
const file=fs.readdirSync(src)[0];
const data=fs.readFileSync(`${src}/${file}`).map(b=>b^(((b|32)>96&&(b|32)<123)*32));
fs.writeFileSync(`${dst}/${file.slice(0,-3)}.out`,data);
