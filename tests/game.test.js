import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { Game } from '../js/game.js';
import { CATEGORIES } from '../js/config.js';

function instance() { const game = new Game({ categoryKey: 'proverbs', difficultyKey: 'easy', timerEnabled: false }); game.start(); return game; }
test('selects a category word and initializes round', () => { const game = instance(); assert.ok(CATEGORIES.proverbs.words.includes(game.getWord())); assert.equal(game.wrongGuesses, 0); });
test('correct and repeated guesses', () => { const game = instance(); const letter = game.getWord().replaceAll(' ', '')[0]; assert.equal(game.guess(letter).hit, true); assert.equal(game.guess(letter), null); });
test('incorrect guess and loss', () => { const game = instance(); game.word = 'A'; game.maskedWord = '_'; for (const letter of 'BCDEFGHIJKLMN') { if (game.isFinished) break; game.guess(letter); } assert.equal(game.isLost(), true); assert.equal(game.won, false); });
test('Polish characters and win', () => { const game = instance(); game.word = 'ĄĆŁ'; game.maskedWord = '___'; for (const letter of 'ĄĆŁ') assert.equal(game.guess(letter).hit, true); assert.equal(game.won, true); assert.equal(game.isFinished, true); });
test('reset through a new round and local background', () => { const first = instance(); first.guess('A'); const next = instance(); assert.equal(next.guessedLetters.size, 0); assert.match(fs.readFileSync(new URL('../assets/background.svg', import.meta.url), 'utf8'), /<svg/); });
