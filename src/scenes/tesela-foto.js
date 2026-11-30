/** tesela-foto — Mara lands by the arch and photographs it (tesela.llegada → tesela.foto). */
import { photoScene } from './shared/photo.js';
import { projectionScene } from './shared/projection.js';
import { withFallback } from './shared/fallback.js';
import { PROJECTION } from '../core/beats.js';

export default withFallback(photoScene('tesela-foto', PROJECTION.foto), projectionScene('tesela-foto', PROJECTION.foto));
