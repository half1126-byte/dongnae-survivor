import {
  loadFullScreenAd,
  showFullScreenAd,
  setDeviceOrientation,
  setScreenAwakeMode,
  IAP,
  Game,
  Storage,
} from '@apps-in-toss/web-framework';

declare global {
  interface Window {
    __AIT_NATIVE_BRIDGE__?: {
      isTossApp: boolean;
      loadFullScreenAd: (opts: { adGroupId: string; onLoaded?: () => void; onError?: (e: unknown) => void }) => void;
      showFullScreenAd: (opts: { adGroupId: string; onEvent: (ev: any) => void; onError: (e: unknown) => void }) => void;
      createOneTimePurchaseOrder: (opts: {
        sku: string;
        processProductGrant: () => Promise<boolean> | boolean;
        onSuccess?: (res: any) => void;
        onError?: (err: any) => void;
      }) => void;
      openLeaderboard: () => void;
      setLeaderboardScore: (scoreStr: string) => void;
      saveStorage: (key: string, val: string) => void;
      loadStorage: (key: string) => Promise<string | null>;
    };
  }
}

const isTossSupported =
  typeof loadFullScreenAd?.isSupported === 'function' && loadFullScreenAd.isSupported();

// 가로 화면 고정 및 플레이 중 화면 꺼짐 방지 (토스 게임 출시 가이드 준수)
try {
  setDeviceOrientation?.({ type: 'landscape' })?.catch(() => {});
  setScreenAwakeMode?.({ enabled: true })?.catch(() => {});
} catch (_) {}

window.__AIT_NATIVE_BRIDGE__ = {
  isTossApp: Boolean(isTossSupported || navigator.userAgent.includes('TossApp')),

  loadFullScreenAd({ adGroupId, onLoaded, onError }) {
    if (!loadFullScreenAd?.isSupported?.()) return;
    loadFullScreenAd({
      options: { adGroupId },
      onEvent: (ev: any) => {
        if (ev?.type === 'loaded' && onLoaded) onLoaded();
      },
      onError: (err: unknown) => {
        if (onError) onError(err);
      },
    });
  },

  showFullScreenAd({ adGroupId, onEvent, onError }) {
    if (!showFullScreenAd?.isSupported?.()) {
      onError(new Error('현재 환경에서 통합 광고를 지원하지 않아요.'));
      return;
    }
    showFullScreenAd({
      options: { adGroupId },
      onEvent,
      onError,
    });
  },

  createOneTimePurchaseOrder({ sku, processProductGrant, onSuccess, onError }) {
    if (!IAP?.createOneTimePurchaseOrder?.isSupported?.()) {
      if (onError) onError(new Error('토스 앱에서 결제를 진행해 주세요.'));
      return;
    }
    const cleanup = IAP.createOneTimePurchaseOrder({
      options: { sku, processProductGrant },
      onEvent: (ev: any) => {
        if (ev?.type === 'success') {
          if (onSuccess) onSuccess(ev);
          cleanup?.();
        }
      },
      onError: (err: unknown) => {
        if (onError) onError(err);
        cleanup?.();
      },
    });
  },

  openLeaderboard() {
    try {
      Game?.openLeaderboard?.();
    } catch (_) {}
  },

  setLeaderboardScore(scoreStr: string) {
    try {
      (Game as any)?.setLeaderboardScore?.({ score: scoreStr });
    } catch (_) {}
  },

  saveStorage(key: string, val: string) {
    try {
      Storage?.setItem?.(key, val);
    } catch (_) {}
  },

  async loadStorage(key: string) {
    try {
      if (Storage?.getItem) return await Storage.getItem(key);
    } catch (_) {}
    return null;
  },
};
