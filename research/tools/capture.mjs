// Captures tablet and mobile screenshots of each dapp's flow with real device emulation
// (viewport, touch, device pixel ratio, mobile user agent) in a fresh, wallet-less Chrome profile.
//
//   node research/tools/capture.mjs                    all apps, tablet + mobile
//   node research/tools/capture.mjs --app=euler,fluid --vp=mobile
//
// Needs puppeteer-core (npm i puppeteer-core) and a local Chrome. Set CHROME_PATH if Chrome is not
// in the default Windows location. Output: research/shots/<app>/<viewport>-<shot>.jpg
// Never connects a wallet, never signs anything, declines cookie banners and never accepts terms.

import { createRequire } from 'node:module';
import { mkdirSync, mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const SHOTS = join(here, '..', 'shots');

async function loadPuppeteer() {
  try { return (await import('puppeteer-core')).default; } catch {}
  // Fallback: the puppeteer-core that ships inside a global Lighthouse install.
  const req = createRequire(join(process.env.APPDATA || '', 'npm', 'node_modules', 'lighthouse', 'package.json'));
  return req('puppeteer-core');
}

const VIEWPORTS = {
  tablet: { width: 834, height: 1194, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true,
    ua: 'Mozilla/5.0 (iPad; CPU OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
};

// Each step: shot name (same suffix as the desktop capture), url, optional actions.
// Actions: ['click', /text/] clicks the smallest visible element whose text matches,
// ['clickSel', 'css'] clicks the first visible match, ['type', n, 'value'] types into the n-th visible input,
// ['tap', x, y] taps at viewport coordinates, ['wait', ms], ['scroll', px].
// actions can also be { tablet: [...], mobile: [...] } when the layouts differ.
const FLOWS = {
  'aave-v3': [
    { shot: '1-dashboard', url: 'https://app.aave.com/?marketName=proto_mainnet_v3' },
    { shot: '2-markets', url: 'https://app.aave.com/markets/?marketName=proto_mainnet_v3' },
    { shot: '3-reserve', url: 'https://app.aave.com/reserve-overview/?underlyingAsset=0xc02aaa39b223fe8d0a0e5c4f27ead9083c756cc2&marketName=proto_mainnet_v3' },
  ],
  'aave-v4': [
    { shot: '1-earn', url: 'https://pro.aave.com/explore/earn' },
    { shot: '2-borrow', url: 'https://pro.aave.com/explore/borrow' },
    { shot: '3-reserve', url: 'https://pro.aave.com/explore/reserve/ethereum/core/main/ETH?tab=borrow' },
    { shot: '4-leverage', url: 'https://pro.aave.com/explore/leverage' },
    { shot: '5-connect-modal', url: 'https://pro.aave.com/explore/earn', actions: [['click', /^(get started|connect|connect wallet|sign in)$/i], ['wait', 2500]] },
  ],
  compound: [
    { shot: '0-rebrand', url: 'https://app.compound.finance/' },
    { shot: '1-dashboard', url: 'https://app.compound.xyz/?market=usdc-mainnet' },
    { shot: '2-markets', url: 'https://app.compound.xyz/markets' },
    { shot: '3-market', url: 'https://app.compound.xyz/markets/usdc-mainnet' },
  ],
  spark: [
    { shot: '1-savings', url: 'https://app.spark.finance/savings' },
    { shot: '2-nav-borrow', url: 'https://app.spark.finance/savings', actions: {
      tablet: [['click', /^borrow$/i], ['wait', 1500]],
      mobile: [['tap', 70, 78], ['wait', 1200], ['click', /^borrow$/i], ['wait', 1200]] } },
    { shot: '3-easy-borrow', url: 'https://app.spark.finance/borrow' },
    { shot: '4-markets', url: 'https://app.spark.finance/markets' },
  ],
  morpho: [
    { shot: '0-terms-gate', url: 'https://app.morpho.org/' },
    { shot: '1-vaults', url: 'https://app.morpho.org/vaults' },
    { shot: '2-vault', url: 'https://app.morpho.org/base/vault/0x050cE30b927Da55177A4914EC73480238BAD56f0/gauntlet-usdc-prime', actions: [['type', 0, '1000'], ['wait', 1500]] },
    { shot: '3-allocation', url: 'https://app.morpho.org/base/vault/0x050cE30b927Da55177A4914EC73480238BAD56f0/gauntlet-usdc-prime', actions: [['click', /^allocation$/i], ['wait', 1500]] },
    { shot: '4-markets', url: 'https://app.morpho.org/variable' },
    { shot: '5-market-borrow', url: 'https://app.morpho.org/base/variable/0x9103c3b4e834476c9a62ea009ba2c884ee42e94e6e314a26f04d312434191836/usdc-cbbtc', actions: [['type', 0, '0.1'], ['type', 1, '2000'], ['wait', 1500]] },
    { shot: '6-fixed-markets', url: 'https://markets.morpho.org/' },
    { shot: '7-fixed-orderbook', url: 'https://markets.morpho.org/markets/base/0xd1ae153f905998f8d5cefe21d7be4959e47dac9f5091c97425bff223786364fd/2027-01-29?side=sell' },
  ],
  euler: [
    { shot: '0-onboarding', url: 'https://app.euler.finance/onboarding?network=1' },
    { shot: '1-explore', url: 'https://app.euler.finance/explore?network=1' },
    { shot: '2-market-graph', url: 'https://app.euler.finance/explore?network=1', actions: [['click', /^Usual Stability Loan$/], ['wait', 2500], ['scroll', 260], ['wait', 1000]] },
    { shot: '3-borrow-multiply', url: 'https://app.euler.finance/borrow?network=1' },
    { shot: '4-pair-multiply', url: 'https://app.euler.finance/borrow/0x2a356443FeE07703266066c6Bb1B11b82d8246AD/0x0F4E2AF3042FdECC3A10707252e8d617DB3B35c3?network=1&tab=multiply' },
  ],
  fluid: [
    { shot: '0-landing', url: 'https://fluid.io/' },
    { shot: '1-lending', url: 'https://fluid.io/1/lending' },
    { shot: '2-borrow-vaults', url: 'https://fluid.io/1/borrowing' },
    { shot: '3-vault', url: 'https://fluid.io/1/borrowing/vaults/11' },
  ],
};

const args = Object.fromEntries(process.argv.slice(2).map(a => a.replace(/^--/, '').split('=')));
const apps = args.app ? args.app.split(',') : Object.keys(FLOWS);
const vps = args.vp ? args.vp.split(',') : Object.keys(VIEWPORTS);
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Runs in the page: clicks the smallest visible element whose own text matches.
function clickByText(src, flags) {
  const re = new RegExp(src, flags);
  const vis = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
  const cands = [...document.querySelectorAll('button, a, [role=button], [role=tab], [role=menuitem], label, div, span, p')]
    .filter(e => re.test((e.innerText || '').trim()) && vis(e))
    .sort((a, b) => a.getBoundingClientRect().width * a.getBoundingClientRect().height - b.getBoundingClientRect().width * b.getBoundingClientRect().height);
  const el = cands[0];
  if (!el) return false;
  (el.closest('button, a, [role=button], [role=tab]') || el).click();
  return true;
}

// Cookie banners: always the privacy-preserving choice.
function declineCookies() {
  const re = /^(decline|decline all|reject|reject all|opt[- ]?out|only necessary|necessary only|deny|deny all)$/i;
  const b = [...document.querySelectorAll('button, a, [role=button]')].find(e => re.test((e.innerText || '').trim()));
  if (b) { b.click(); return true; }
  return false;
}

function maskAddresses() {
  const re = /0x[0-9a-fA-F]{2,8}(\.\.\.|…)[0-9a-fA-F]{2,8}|0x[0-9a-fA-F]{40}/g;
  const w = document.createTreeWalker(document.body, 4); let n;
  while ((n = w.nextNode())) if (re.test(n.textContent)) n.textContent = n.textContent.replace(re, '0x••••…••••');
}

const puppeteer = await loadPuppeteer();
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (!existsSync(chrome)) throw new Error('Chrome not found, set CHROME_PATH');

for (const vpName of vps) {
  const vp = VIEWPORTS[vpName];
  const browser = await puppeteer.launch({
    executablePath: chrome, headless: true,
    userDataDir: mkdtempSync(join(tmpdir(), `capture-${vpName}-`)),
    args: ['--lang=en-US', '--no-first-run', '--no-default-browser-check'],
  });
  for (const app of apps) {
    mkdirSync(join(SHOTS, app), { recursive: true });
    for (const step of FLOWS[app] || []) {
      const page = await browser.newPage();
      await page.setUserAgent(vp.ua);
      await page.setViewport({ width: vp.width, height: vp.height, deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch });
      const out = join(SHOTS, app, `${vpName}-${step.shot}.jpg`);
      try {
        await page.goto(step.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
        await sleep(6000);
        if (await page.evaluate(declineCookies)) await sleep(800);
        const actions = Array.isArray(step.actions) ? step.actions : (step.actions || {})[vpName] || [];
        for (const [kind, a, b] of actions) {
          if (kind === 'wait') await sleep(a);
          else if (kind === 'scroll') await page.evaluate(y => window.scrollBy(0, y), a);
          else if (kind === 'tap') await page.touchscreen.tap(a, b);
          else if (kind === 'click') { const ok = await page.evaluate(clickByText, a.source, a.flags); if (!ok) console.log(`  · ${app}/${step.shot}: no element for ${a}`); }
          else if (kind === 'clickSel') { const el = await page.$(a); if (el) await el.click(); else console.log(`  · ${app}/${step.shot}: no element for ${a}`); }
          else if (kind === 'type') {
            const inputs = (await page.$$('input:not([type=hidden]):not([type=checkbox]):not([type=search])'));
            const visible = []; for (const i of inputs) if (await i.isIntersectingViewport().catch(() => false)) visible.push(i);
            if (visible[a]) { await visible[a].click(); await visible[a].type(b, { delay: 40 }); } else console.log(`  · ${app}/${step.shot}: no input #${a}`);
          }
        }
        await page.evaluate(declineCookies);
        await page.evaluate(maskAddresses);
        await page.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.blur());
        await page.screenshot({ path: out, type: 'jpeg', quality: 78 });
        console.log(`ok ${vpName} ${app}/${step.shot}  ${page.url().split('?')[0].slice(0, 90)}`);
      } catch (e) {
        console.log(`FAIL ${vpName} ${app}/${step.shot}: ${e.message.split('\n')[0]}`);
      }
      await page.close();
    }
  }
  await browser.close();
}
