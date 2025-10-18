import { moo } from "./moo.js";
// cowsay provides named exports (say, think, etc.); there is no default export in its ESM build.
import { say } from "cowsay";
const name = "World";
// console.log(moo(name));
console.log(say({ text: moo(name) }));