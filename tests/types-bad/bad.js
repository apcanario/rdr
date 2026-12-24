// Three faults on purpose, for tests/types.test.mjs. No page loads this file.
import { events } from '../../engine.js';

events({}, 0, 1).nxt();
Math.max('one');
document.querySelector('p').vibrate(5);
