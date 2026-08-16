import { useEffect } from 'react';

const SYNC_EVENT_NAME = 'asceta_ad_control_update';
const BROADCAST_CHANNEL_NAME = 'asceta_ad_control_channel';

let broadcastChannel: BroadcastChannel | null = null;
if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
  try {
    broadcastChannel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
  } catch (e) {
    console.warn('BroadcastChannel not available:', e);
  }
}

/**
 * Dispatch an update event to notify all components in the current tab and other open tabs
 * @param key Optional specific key that was changed (e.g. 'asceta_carousel_images')
 */
export const notifyAdControlUpdate = (key?: string) => {
  if (typeof window === 'undefined') return;

  // 1. Dispatch custom event for same-tab reactive components
  const customEvent = new CustomEvent(SYNC_EVENT_NAME, { detail: { key, timestamp: Date.now() } });
  window.dispatchEvent(customEvent);

  // 2. Broadcast across browser tabs via BroadcastChannel
  if (broadcastChannel) {
    try {
      broadcastChannel.postMessage({ key, timestamp: Date.now() });
    } catch (e) {
      console.warn('Failed to post message to BroadcastChannel:', e);
    }
  }
};

/**
 * React hook to subscribe to AD Control Portal updates
 * @param callback Callback function executed when any AD Control setting is updated
 */
export const useAdControlSync = (callback: (key?: string) => void) => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Handler for same-tab CustomEvent updates
    const handleCustomEvent = (event: Event) => {
      const customEvent = event as CustomEvent<{ key?: string }>;
      callback(customEvent.detail?.key);
    };

    // Handler for cross-tab BroadcastChannel updates
    const handleBroadcastMessage = (event: MessageEvent<{ key?: string }>) => {
      callback(event.data?.key);
    };

    // Handler for fallback window storage event
    const handleStorageEvent = (event: StorageEvent) => {
      if (event.key && event.key.startsWith('asceta_')) {
        callback(event.key);
      }
    };

    window.addEventListener(SYNC_EVENT_NAME, handleCustomEvent);
    window.addEventListener('storage', handleStorageEvent);

    let channelListener: BroadcastChannel | null = null;
    if ('BroadcastChannel' in window) {
      try {
        channelListener = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
        channelListener.onmessage = handleBroadcastMessage;
      } catch (e) {
        console.warn('BroadcastChannel listener error in hook:', e);
      }
    }

    return () => {
      window.removeEventListener(SYNC_EVENT_NAME, handleCustomEvent);
      window.removeEventListener('storage', handleStorageEvent);
      if (channelListener) {
        channelListener.close();
      }
    };
  }, [callback]);
};
