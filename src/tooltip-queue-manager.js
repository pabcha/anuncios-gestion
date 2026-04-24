/**
 * TooltipQueueManager
 *
 * Manages an ordered list of tooltip messages that are shown one per page visit.
 * The current position is persisted in localStorage so the queue survives page
 * reloads.
 *
 * Lifecycle:
 *   - On each page load, `currentMessage` returns the message at the stored index.
 *   - Calling `acknowledge()` advances the index (persists to localStorage).
 *   - Once all messages have been acknowledged, `currentMessage` returns null.
 *
 * @example
 *   const queue = new TooltipQueueManager('my-feature', [
 *     'Primera novedad: ahora puedes editar.',
 *     'Segunda novedad: exporta tus datos.',
 *   ])
 *
 *   queue.currentMessage   // 'Primera novedad...'  (first visit)
 *   queue.acknowledge()
 *   // -- page reload --
 *   queue.currentMessage   // 'Segunda novedad...'  (second visit)
 *   queue.acknowledge()
 *   // -- page reload --
 *   queue.currentMessage   // null  (no more messages)
 */
export class TooltipQueueManager {
  /**
   * @param {string}   storageKey - Unique key scoping this queue in localStorage.
   * @param {string[]} messages   - Ordered list of messages to display.
   */
  constructor(storageKey, messages) {
    if (!storageKey || typeof storageKey !== 'string') {
      throw new Error('TooltipQueueManager: storageKey must be a non-empty string')
    }
    if (!Array.isArray(messages) || messages.length === 0) {
      throw new Error('TooltipQueueManager: messages must be a non-empty array')
    }

    this._key = `tooltipQueue_${storageKey}`
    this._messages = messages

    // Initialise storage on first use.
    if (localStorage.getItem(this._key) === null) {
      localStorage.setItem(this._key, '0')
    }
  }

  /**
   * The message that should be displayed on the current page visit.
   * Returns null when all messages have been acknowledged.
   * @returns {string|null}
   */
  get currentMessage() {
    const index = this._readIndex()
    if (index >= this._messages.length) return null
    return this._messages[index]
  }

  /**
   * Marks the current message as seen and advances to the next one.
   * Idempotent when the queue is already exhausted.
   */
  acknowledge() {
    const index = this._readIndex()
    if (index < this._messages.length) {
      localStorage.setItem(this._key, String(index + 1))
    }
  }

  /**
   * Returns the 0-based index of the current message.
   * @returns {number}
   */
  get currentIndex() {
    return this._readIndex()
  }

  /**
   * Total number of messages in the queue.
   * @returns {number}
   */
  get total() {
    return this._messages.length
  }

  /**
   * True when there are no more messages to display.
   * @returns {boolean}
   */
  get isExhausted() {
    return this.currentMessage === null
  }

  // ---------------------------------------------------------------------------
  // Private helpers
  // ---------------------------------------------------------------------------

  _readIndex() {
    const raw = localStorage.getItem(this._key)
    const parsed = parseInt(raw, 10)
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0
  }
}
