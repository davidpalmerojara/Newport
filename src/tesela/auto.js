// Entry for pages that only need the comparator (tesela.html, the test page):
// mounts every [data-tesela-compare="<manifest url>"] element.
import { autoMount } from './comparator.js';

autoMount().catch((err) => console.error('[tesela-compare]', err));
