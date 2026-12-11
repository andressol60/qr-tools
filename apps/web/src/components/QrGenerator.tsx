import { useEffect, useMemo, useRef, useState } from 'react';
import { wifiPayload, type WifiData } from '../lib/qr/payload';
import { buildMatrix, drawCanvas, toSvg, type Ecc } from '../lib/qr/render';
import { saveBlob } from '../lib/download';

export default function QrGenerator({ initialMode = 'text' }: { initialMode?: 'text' | 'wifi' }) {
  const [mode, setMode] = useState(initialMode);
  const [text, setText] = useState('');
  const [wifi, setWifi] = useState<WifiData>({ ssid: '', password: '', security: 'WPA', hidden: false });
  const [fg, setFg] = useState('#16202e');
  const [bg, setBg] = useState('#ffffff');
  const [size, setSize] = useState(1024);
  const [ecc, setEcc] = useState<Ecc>('M');
  const cv = useRef<HTMLCanvasElement>(null);

  const data = mode === 'wifi' ? wifiPayload(wifi) : text.trim();
  const matrix = useMemo(() => (data ? buildMatrix(data, ecc) : null), [data, ecc]);
  useEffect(() => { if (matrix && cv.current) drawCanvas(cv.current, matrix, fg, bg, size); }, [matrix, fg, bg, size]);

  const msg = !data
    ? mode === 'wifi' ? 'Enter your network name to see the code.' : 'Your QR code will appear here.'
    : !matrix ? 'That is too much text for one QR code. Try something shorter.' : '';
  const setW = (p: Partial<WifiData>) => setWifi({ ...wifi, ...p });

  return (
    <div className="tool">
      <div className="card">
        <div className="tabs" role="group" aria-label="QR code type">
          <button type="button" aria-pressed={mode === 'text'} onClick={() => setMode('text')}>Link or text</button>
          <button type="button" aria-pressed={mode === 'wifi'} onClick={() => setMode('wifi')}>WiFi</button>
        </div>
        {mode === 'text' ? (
          <>
            <label htmlFor="txt">Link or text</label>
            <textarea id="txt" value={text} placeholder="https://example.com" onChange={(e) => setText(e.target.value)} />
          </>
        ) : (
          <>
            <label htmlFor="ssid">Network name (SSID)</label>
            <input type="text" id="ssid" autoComplete="off" value={wifi.ssid} onChange={(e) => setW({ ssid: e.target.value })} />
            <div className="row">
              <div>
                <label htmlFor="sec">Security</label>
                <select id="sec" value={wifi.security} onChange={(e) => setW({ security: e.target.value as WifiData['security'] })}>
                  <option value="WPA">WPA/WPA2/WPA3</option><option value="WEP">WEP</option><option value="nopass">None</option>
                </select>
              </div>
              <div>
                <label htmlFor="pw">Password</label>
                <input type="text" id="pw" autoComplete="off" value={wifi.password} onChange={(e) => setW({ password: e.target.value })} />
              </div>
            </div>
            <label className="chk"><input type="checkbox" checked={wifi.hidden} onChange={(e) => setW({ hidden: e.target.checked })} /> Hidden network</label>
          </>
        )}
        <div className="row">
          <div><label htmlFor="fg">QR color</label><input type="color" id="fg" value={fg} onChange={(e) => setFg(e.target.value)} /></div>
          <div><label htmlFor="bg">Background</label><input type="color" id="bg" value={bg} onChange={(e) => setBg(e.target.value)} /></div>
        </div>
        <div className="row">
          <div>
            <label htmlFor="size">PNG size</label>
            <select id="size" value={size} onChange={(e) => setSize(+e.target.value)}>
              <option value={512}>512 px</option><option value={1024}>1024 px</option><option value={2048}>2048 px</option>
            </select>
          </div>
          <div>
            <label htmlFor="ecc">Error correction</label>
            <select id="ecc" value={ecc} onChange={(e) => setEcc(e.target.value as Ecc)}>
              <option value="L">Low</option><option value="M">Medium</option><option value="Q">Quartile</option><option value="H">High</option>
            </select>
          </div>
        </div>
      </div>
      <div className="card prev">
        <div className="box">
          <canvas ref={cv} width={1} height={1} className={matrix ? '' : 'hide'} aria-label="Your QR code" />
          {!matrix && <p id="msg">{msg}</p>}
        </div>
        <div className="dl">
          <button type="button" disabled={!matrix} onClick={() => cv.current?.toBlob((b) => b && saveBlob(b, 'qr-code.png'))}>Download PNG</button>
          <button type="button" disabled={!matrix} onClick={() => matrix && saveBlob(new Blob([toSvg(matrix, fg, bg)], { type: 'image/svg+xml' }), 'qr-code.svg')}>Download SVG</button>
        </div>
      </div>
    </div>
  );
}
