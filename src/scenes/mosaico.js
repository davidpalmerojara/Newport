/** mosaico — the photograph splits into tiles (an illustration; the real numbers are in the comparator). */
import { photoScene } from './shared/photo.js';
import { projectionScene } from './shared/projection.js';
import { withFallback } from './shared/fallback.js';
import { PROJECTION } from '../core/beats.js';

export default withFallback(photoScene('mosaico', PROJECTION.mosaico), projectionScene('mosaico', PROJECTION.mosaico));
