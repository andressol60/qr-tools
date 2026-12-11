export type WifiSecurity = 'WPA' | 'WEP' | 'nopass';
export interface WifiData { ssid: string; password: string; security: WifiSecurity; hidden: boolean }

const esc = (s: string) => s.replace(/([\\;,:"])/g, '\\$1');

/** Texto estándar que los celulares reconocen como red WiFi. */
export function wifiPayload(w: WifiData): string {
  if (!w.ssid) return '';
  const pass = w.security === 'nopass' ? '' : `P:${esc(w.password)};`;
  return `WIFI:T:${w.security};S:${esc(w.ssid)};${pass}H:${w.hidden};;`;
}
