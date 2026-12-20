import { BcLexer } from "../source/lexer/bc-lexer.js";

const expression = "(12 + 3) * 4 - 8 / 2";
const tokens = BcLexer.tokenize(expression);

console.table(tokens);
