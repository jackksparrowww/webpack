/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const { TextDecoder } = require("../util/nodeApi");
const {
	escapeHtmlCodePoint,
	getEncoder,
	toDocument
} = require("./documentEncoding");
const { declaredCharset } = require("./syntax-parser");

// What the HTML minifier needs of a page in another encoding, which webpack
// hands it one character per byte (see `documentEncoding`).

const NON_ASCII_REGEXP = /[^\0-\u007F]/;

/**
 * Whether text holds a character the encoding has no bytes for.
 * @param {string} text the characters
 * @param {string} encoding the encoding
 * @returns {boolean} whether one is missing
 */
const lacksCharacter = (text, encoding) => {
	if (encoding.startsWith("utf-16") || !NON_ASCII_REGEXP.test(text)) {
		return false;
	}
	const encoder = getEncoder(encoding);
	for (const char of text) {
		if (char.charCodeAt(0) >= 0x80 && !encoder.has(char)) return true;
	}
	return false;
};

/**
 * The encoding a page's own bytes declare, as a browser finds it before
 * reading them: the canonical encoding name its `<meta>` names, undefined
 * where it declares none, or names UTF-8 or UTF-16 (a browser reads both as
 * UTF-8), or where the text holds a character no byte of its own could spell
 * (a step put there), or a label this runtime cannot decode. Unlike
 * `decodePage` this reads the page itself as it stands: a page whose bytes
 * hold only printable ASCII is the same in any single-byte encoding, so its
 * encoding is resolved to screen answers a renderer brings without rewriting
 * a page that needs no decoding.
 * @param {string} text the page's bytes, one character per byte
 * @returns {string | undefined} the encoding, or undefined where it names none it holds
 */
const encodingOf = (text) => {
	// a NUL is read as U+FFFD, which a script could only hold as text of its own
	if (text.includes("\0") || /[^\0-\u00FF]/.test(text)) return;
	const label = declaredCharset(text.slice(0, 1024));
	if (label === undefined) return;
	/** @type {string} */
	let encoding;
	try {
		encoding = new TextDecoder(label.trim()).encoding;
	} catch (_err) {
		return;
	}
	return encoding.startsWith("utf-") ? undefined : encoding;
};

/**
 * The characters of a page held one character per byte (see `decodeDocument`),
 * when the encoding its `<meta>` declares reads them and writes them back.
 * @param {string} text the page's bytes, one character per byte
 * @returns {{ encoding: string, text: string } | undefined} its encoding and characters
 */
const decodePage = (text) => {
	const encoding = encodingOf(text);
	if (encoding === undefined) return;
	/** @type {string} */
	let decoded;
	try {
		decoded = new TextDecoder(encoding, { fatal: true }).decode(
			Buffer.from(text, "latin1")
		);
	} catch (_err) {
		return;
	}
	// ISO-2022-JP's escapes, which a reference to ESC would write too, or a
	// byte that is one of two for a character
	if (
		encoding === "iso-2022-jp" ||
		toDocument(decoded, encoding, escapeHtmlCodePoint) !== text
	) {
		return;
	}
	return { encoding, text: decoded };
};

/**
 * Characters written back into a page in another encoding: each one it holds
 * as its bytes, any other as a character reference.
 * @param {string} text the characters
 * @param {string} encoding the page's encoding
 * @returns {string} the page's bytes, one character per byte
 */
const encodePage = (text, encoding) =>
	toDocument(text, encoding, escapeHtmlCodePoint);

module.exports.decodePage = decodePage;
module.exports.encodePage = encodePage;
module.exports.encodingOf = encodingOf;
module.exports.lacksCharacter = lacksCharacter;
