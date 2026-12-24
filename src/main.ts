import '@fontsource/shippori-mincho/800.css';
import '@fontsource/zen-kaku-gothic-new/500.css';
import '@fontsource/zen-kaku-gothic-new/700.css';
import '@fontsource/zen-kaku-gothic-new/900.css';
import '@fontsource/klee-one/600.css';
import './styles.css';
import { Game } from './game';

const game = new Game();
(window as any).hanko = game; // dev handle for playtests
if (new URLSearchParams(location.search).has('dev')) void import('./dev').then((m) => m.installDev(game));
if (import.meta.env.DEV) void import('./note').then((m) => m.installNotes(game)); // the tester's notes: not in a build
void game.boot();
