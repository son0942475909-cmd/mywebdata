import {
  shouldBlockDevtools,
  type ClientSecurityEnv,
} from '../utils/clientSecurity';
import { hideShield, showShield } from './shield';

/**
 * Layer 12: DevTools shield active in production builds (disable with VITE_BLOCK_DEVTOOLS=0).
 * Blocks common inspect shortcuts + contextmenu, and detects docked/open DevTools
 * via window dimension delta + debugger timing check.
 */
export function installDevtoolsGuard(env?: ClientSecurityEnv): () => void {
  if (typeof window === 'undefined' || !shouldBlockDevtools(env)) {
    return () => {};
  }

  const onContextMenu = (e: MouseEvent) => {
    e.preventDefault();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const key = e.key.toUpperCase();
    const isF12 = key === 'F12';
    const isInspect =
      (e.ctrlKey || e.metaKey) && e.shiftKey && (key === 'I' || key === 'J' || key === 'C');
    const isViewSource = (e.ctrlKey || e.metaKey) && key === 'U';
    if (isF12 || isInspect || isViewSource) {
      e.preventDefault();
    }
  };

  const checkDevtoolsOpen = () => {
    const hasOuterDims = window.outerWidth > 0 && window.outerHeight > 0;
    const widthDelta = hasOuterDims ? Math.abs(window.outerWidth - window.innerWidth) : 0;
    const heightDelta = hasOuterDims ? Math.abs(window.outerHeight - window.innerHeight) : 0;
    const dockedOpen = widthDelta > 160 || heightDelta > 160;

    let pausedByDebugger = false;
    try {
      const start = performance.now();
      // eslint-disable-next-line no-debugger
      debugger;
      const elapsed = performance.now() - start;
      if (elapsed > 120) {
        pausedByDebugger = true;
      }
    } catch {
      // ignore if restricted
    }

    if (dockedOpen || pausedByDebugger) {
      showShield('devtools', { dismissible: false });
    } else {
      hideShield('devtools');
    }
  };

  window.addEventListener('contextmenu', onContextMenu);
  window.addEventListener('keydown', onKeyDown, true);
  const timerId = window.setInterval(checkDevtoolsOpen, 1400);

  return () => {
    window.removeEventListener('contextmenu', onContextMenu);
    window.removeEventListener('keydown', onKeyDown, true);
    window.clearInterval(timerId);
    hideShield('devtools');
  };
}
