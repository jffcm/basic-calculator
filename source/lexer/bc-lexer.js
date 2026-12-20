// @ts-check

const TokenKind = Object.freeze({
  NUMBER: "NUMBER",
  PLUS: "PLUS",
  MINUS: "MINUS",
  MULTIPLY: "MULTIPLY",
  DIVIDE: "DIVIDE",
  LPAREN: "LPAREN",
  RPAREN: "RPAREN",
});

/**
 * @typedef {(typeof TokenKind)[keyof typeof TokenKind]} TokenKind
 */

/**
 * @typedef {Object} Token
 * @property {TokenKind} kind
 * @property {string} lexeme
 */
export class BcLexer {
  /** @type {Readonly<Record<string, TokenKind>>} */
  static #SINGLE_CHAR_TOKENS = Object.freeze({
    "+": TokenKind.PLUS,
    "-": TokenKind.MINUS,
    "*": TokenKind.MULTIPLY,
    "/": TokenKind.DIVIDE,
    "(": TokenKind.LPAREN,
    ")": TokenKind.RPAREN,
  });

  /**
   * @param {string} source
   * @returns {Token[]}
   */
  static tokenize(source) {
    /** @type {Token[]} */
    const tokens = [];

    let cursor = 0;
    const sourceLength = source.length;

    while (cursor < sourceLength) {
      const character = source[cursor];

      if (BcLexer.#isIgnoredWhitespace(character)) {
        ++cursor;
        continue;
      }

      if (BcLexer.#isDigit(character)) {
        const start = cursor;

        // Maximal munch
        do {
          ++cursor;
        } while (BcLexer.#isDigit(source[cursor]));

        const lexeme = source.slice(start, cursor);

        tokens.push({
          kind: TokenKind.NUMBER,
          lexeme,
        });

        continue;
      }

      if (Object.hasOwn(BcLexer.#SINGLE_CHAR_TOKENS, character)) {
        ++cursor;

        tokens.push({
          kind: BcLexer.#SINGLE_CHAR_TOKENS[character],
          lexeme: character
        });

        continue;
      }

      ++cursor;
    }

    return tokens;
  }

  /**
   * @param {string} character
   * @returns {boolean}
   */
  static #isDigit(character) {
    return character >= "0" && character <= "9";
  }

  /**
   * @param {string} character
   * @returns {boolean}
   */
  static #isIgnoredWhitespace(character) {
    switch (character) {
      case " ":
      case "\t":
      case "\v":
      case "\f":
      case "\r":
        return true;
      default:
        return false;
    }
  }
}
