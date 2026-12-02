import { disposeMarkedUnneededNodes } from '../disposal/cleanup';
import { markedUnneededCount } from '../graph/marking';
import type { MutableDerivedNode } from '../graph/nodes';
import { refreshNodeAndRecordChange } from '../graph/pull';
import { FLUSH_IDLE, FLUSH_RUNNING } from '../state';
import { notifyRetainsOfChangedNodes } from './notifications';

type FlushState = typeof FLUSH_IDLE | typeof FLUSH_RUNNING;

export let flushState: FlushState = FLUSH_IDLE;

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
  flushState = FLUSH_RUNNING;
  refreshNodesInFlushQueue(flushQueue);
  if (markedUnneededCount > 0) {
    disposeMarkedUnneededNodes();
  }
  notifyRetainsOfChangedNodes();
  flushState = FLUSH_IDLE;
}

/**
 * While the flush refreshes A, A's computation can read B before B's turn
 * in the queue. That read refreshes B immediately. If B changes, the pull
 * uses this same queue for B's affected readers and records B for notification.
 * The refresh loop clears this reference before callbacks run.
 */
export let refreshQueue: Array<MutableDerivedNode<unknown>> | undefined;

function refreshNodesInFlushQueue(
  flushQueue: Array<MutableDerivedNode<unknown>>,
): void {
  refreshQueue = flushQueue;
  // Refresh can append downstream callbacks. Read the current length so
  // every queued node has its final value before the first notification.
  for (let index = 0; index < flushQueue.length; index += 1) {
    refreshNodeAndRecordChange(flushQueue, flushQueue[index]!);
  }
  refreshQueue = undefined;
}
