/** visor — the shot moves into the camera's screen and fills the frame. */
import { photoScene } from './shared/photo.js';
import { projectionScene } from './shared/projection.js';
import { withFallback } from './shared/fallback.js';
import { PROJECTION } from '../core/beats.js';

export default withFallback(photoScene('visor', PROJECTION.visor), projectionScene('visor', PROJECTION.visor));
