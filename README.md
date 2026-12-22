# Anthe Trading

A crypto trading terminal that runs entirely in the browser: live charts, a multi-chart Split View,
an on-chart trading agent, market news, wallets and token swaps on TON through STON.fi. It also ships as a
Telegram Mini App. **Early Access.**

| | |
|---|---|
| Website | https://rrch0ofreelance-hue.github.io/anthe-trading/ |
| Telegram Mini App build | https://rrch0ofreelance-hue.github.io/anthe-trading/tg/ |

The site opens on the Anthe hub, the home of all Anthe apps. Choose **Anthe Trading** there to open the terminal.

![Anthe hub](assets/hub.jpg)

![Anthe Trading home screen](assets/home.jpg)

| Split View | Coin page |
|---|---|
| ![Two charts side by side](assets/split-view.jpg) | ![TON coin page](assets/ton.jpg) |

## What works today

- **Live charts**: line, candles and bars, 15m to 1M, moving averages, volume, price alerts, history loaded as you scroll.
- **Split View**: 2, 3 or 4 charts at once, each with its own coin and timeframe, crosshairs moving together.
- **Agent**: scans the 1m and 15m charts (ICT concepts, liquidity, RSI) and marks an intraday setup on the chart.
  It is a chart analysis tool, not financial advice, and it does not place trades.
- **Market and news**: Binance pairs by volume, seven news feeds, Fear & Greed index.
- **AI forecast**: optional, with the user's own Anthropic API key, which is kept in their browser.
- **Nebula wallet**: a self-custody wallet for Ethereum, BNB Chain, Polygon, Arbitrum and Base. It opens on test networks.
  The keys are encrypted with the user's password and never leave the device.
- **Five interface languages**: English, Ukrainian, German, Polish, Russian.

## STON.fi

Swaps run inside Anthe through the [Omniston widget](https://docs.ston.fi/developer-section/widget).
Press **Swap** on the page of a TON coin, or **Swap on TON** on the home screen.

![Swap window with a live Omniston quote](assets/swap.jpg)

| Part | Website | Mini App |
|---|---|---|
| Live Omniston quote and route, updated while the window is open | Yes | Yes |
| Pair taken from the open chart: GRAM, NOT, DOGS, HMSTR, CATI | Yes | Yes |
| Any other token from STON.fi's list, by search or address | Yes | Yes |
| Wallet through TON Connect | Opened by the widget | One session shared with the app's Wallet tab |
| GRAM balance and its USD value | In the swap window | In the Wallet tab too |

- Users sign every swap in their own wallet. Anthe never holds funds and never sees keys.
- Anthe takes no fee on swaps at the moment. An integrator fee is supported but switched off: see `REFERRAL.ENABLED` in `index.html`.
- The widget is loaded from `widget.ston.fi` only when a visitor opens the swap for the first time.
- If it cannot load, the window offers a retry and a link to the same pair on STON.fi.

Next: a market page for tokens that trade only on TON, charts for them, and swaps in the Windows app.

<img src="assets/ton-connect.jpg" width="280" alt="TON Connect in the Mini App">

## Repository

```
docs/                          the website, served by GitHub Pages
  index.html                   the whole app: HTML, CSS and JavaScript in one file
  coin.obj                     3D coin model
  manifest.json, sw.js         installable web app, works offline after the first visit
  tonconnect-manifest.json     what TON wallets show when they connect
  tg/                          the Telegram Mini App build, with its own manifest
assets/                        pictures for this page
```

There is no backend, no database and no build step. Settings are stored in the visitor's browser.

## Run it locally

Any static file server will do, for example:

```bash
python -m http.server 8080 --directory docs
```

Then open http://localhost:8080. TON Connect needs a public HTTPS address, so wallets connect only on the hosted version.
Quotes work locally too.

## Data and libraries

- Prices: Binance public API and WebSocket. Fear & Greed: alternative.me. TON balance: toncenter.
- News: public RSS feeds through rss2json.
- Swaps: [STON.fi Omniston widget](https://github.com/ston-fi/omniston-widget).
- Charts: [TradingView Lightweight Charts](https://github.com/tradingview/lightweight-charts).
- [three.js](https://github.com/mrdoob/three.js), [ethers](https://github.com/ethers-io/ethers.js),
  [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator), [mtcute](https://github.com/mtcute/mtcute),
  [TON Connect UI](https://github.com/ton-connect/sdk).

## Licence

[Apache License 2.0](LICENSE)
