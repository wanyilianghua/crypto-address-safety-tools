# 🛡️ Crypto Address Safety Tools

Two tiny, free, **100% in-browser** tools to check a crypto wallet address before you send money — nothing is uploaded, nothing is stored, no tracking.

**[▶ Live demo](https://wanyilianghua.github.io/crypto-address-safety-tools/)** · Made by **[hexlucky.com](https://www.hexlucky.com)**

---

## What's inside

### 1. Address poisoning checker
Scammers generate a fake address that **starts and ends the same** as one you already use, differing only in the middle, then send you a **zero-value transfer** so the fake lands in your transaction history. The next time you copy an address from history, your money goes to them.

Paste the address you're **about to pay** and an address you've **verified**. The tool tells you instantly whether they're the same address, and **highlights every differing character in red**.

### 2. Wallet address validator
Paste any address and it tells you **which chain** it belongs to and whether the **format is valid**:
- **TRON** (`T…`, 34 chars) — full checksum verification, so a single mistyped or missing character is caught.
- **Ethereum / BNB Chain** (`0x…`, 42 chars) — format check.

---

## Why "in-browser" matters
A tool meant to protect your crypto should never ask you to upload your addresses to a server. Everything here runs as plain JavaScript in your own browser — you can read every line in [`tools.js`](tools.js), open the page offline, or host it yourself. **No network request is ever made.**

## Run it yourself
Just open `index.html` in a browser. No build step, no dependencies, no server needed. To host it, drop the three files on any static host (GitHub Pages, Netlify, your own site…).

```
index.html   the page (UI + text, English + 中文)
tools.js     the logic (poisoning comparison + TRON checksum + format check)
LICENSE      MIT
```

## License
[MIT](LICENSE) — use it, change it, embed it, ship it. Attribution appreciated but not required.

---

# 🛡️ 钱包地址安全小工具（中文）

两个免费、**完全在浏览器里运行**的小工具，转账前先检查钱包地址——不上传、不存储、无追踪。

**[▶ 在线试用](https://wanyilianghua.github.io/crypto-address-safety-tools/)** · 作者 **[玄鸿福址 hexlucky.com](https://www.hexlucky.com)**

### 一、地址投毒检查
骗子会生成一个**开头和结尾都跟你常用地址一样**、只有中间不同的假地址，再往你钱包转一笔**零金额**，让假地址混进你的交易记录。你下次从记录里复制地址，钱就转给了骗子。

把你**要转账的地址**和**你确认过的正确地址**分别粘进来，马上告诉你是不是同一个，**不同的字会标红**。

### 二、钱包地址校验
粘一个地址，告诉你它是**哪条链**、格式**对不对**：
- **波场 TRON**（`T` 开头 34 位）——做完整校验，抄错、少抄一位都能查出来。
- **以太坊 / 币安链**（`0x` 开头 42 位）——格式检查。

### 为什么强调"在浏览器里算"
一个用来保护你资产的工具，不该让你把地址上传到别人的服务器。这里所有逻辑都是浏览器里的普通 JavaScript，[`tools.js`](tools.js) 每一行你都能看，断网也能用，也可以自己架。**全程不发任何网络请求。**

### 自己运行
直接用浏览器打开 `index.html` 即可，无需安装、无依赖、无需服务器。想自己架站，把三个文件丢到任意静态托管（GitHub Pages、Netlify、你自己的网站）即可。

### 许可证
[MIT](LICENSE) —— 随便用、随便改、随便集成。注明来源更好，但不强制。
