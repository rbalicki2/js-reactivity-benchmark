import { disposeMarkedUnneededNodes } from '../disposal/cleanup';
import { markedUnneededCount } from '../graph/marking';
import type { MutableDerivedNode } from '../graph/nodes';
import { verifyDerivedDependencies } from '../graph/pull';
import { recomputeCallbackNodeDuringFlush } from '../graph/recompute';
import { CLEAN, MAYBE_DIRTY, FLUSH_IDLE, FLUSH_RUNNING } from '../state';
import { notifyRetainsOfChangedNodes } from './notifications';
import { flushState } from './flush-state';

/**
 * Guarantee: every `onChange` runs after the flush has refreshed every node
 * on the flush queue, in the order of each node's first recompute that
 * changed its value.
 *
 * Internal invariant: an `onChange` writes nothing, so it puts no node on the
 * flush queue and no node on the marked-unneeded list.
 */
export function refreshQueuedNodesAndNotifyCallbacks(
  flushQueue: Array<MutableDerivedNode<unknown>>,
): void {
  flushState.phase = FLUSH_RUNNING;
  flushState.refreshQueue = flushQueue;
  // Marking only queues nodes with a callback. They stay retained throughout
  // refresh. A nested pull can refresh an entry early or append more readers.
  for (let index = 0; index < flushQueue.length; index += 1) {
    const node = flushQueue[index]!;
    const status = node.status;
    if (status === CLEAN) continue;
    if (status === MAYBE_DIRTY && verifyDerivedDependencies(node) === CLEAN)
      continue;
    recomputeCallbackNodeDuringFlush(flushQueue, node);
  }
  flushState.refreshQueue = undefined;
  if (markedUnneededCount > 0) {
    disposeMarkedUnneededNodes();
  }
  notifyRetainsOfChangedNodes();
  flushState.phase = FLUSH_IDLE;
}
