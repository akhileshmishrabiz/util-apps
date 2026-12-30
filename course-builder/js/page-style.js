// Styles of the finished page. Everything is scoped to #ldb, so it never touches the rest of your site.
// Keep blank lines and the "&" sign out of this text: WordPress changes them.
CB.pageStyle = `
#ldb {
  --bg: #0e1527;
  --accent: #1de9e6;
  --onaccent: #0e1527;
  --head: #f05d3e;
  --line: #2a3a63;
  --text: #e9eefb;
  --soft: #b3c0dd;
  --ink: #0e1527;
  --pale: #eef2fc;
  --display: "LD Display", "Bebas Neue", "Arial Narrow", Impact, sans-serif;
  --sans: "LD Sans", Inter, system-ui, sans-serif;
  --code: "LD Code", "Source Code Pro", ui-monospace, Menlo, Consolas, monospace;
  position: relative;
  display: block;
  margin: 0 auto;
  background: var(--bg);
  color: var(--text);
  font: 400 16.5px/1.65 var(--sans);
  text-align: left;
  -webkit-text-size-adjust: 100%;
}
#ldb.ld-wide {
  width: min(94vw, 1180px);
  left: 50%;
  margin-left: calc(min(94vw, 1180px) / -2);
  margin-right: 0;
}
#ldb .ld-in {
  container-type: inline-size;
  position: relative;
}
#ldb *,
#ldb *::before,
#ldb *::after {
  box-sizing: border-box;
}
#ldb [hidden] {
  display: none !important;
}
#ldb h2,
#ldb h3,
#ldb h4,
#ldb p,
#ldb ul,
#ldb li,
#ldb table,
#ldb tbody,
#ldb tr,
#ldb th,
#ldb td,
#ldb article,
#ldb section,
#ldb nav,
#ldb details,
#ldb summary,
#ldb label {
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  letter-spacing: normal;
  text-transform: none;
  text-align: left;
  text-indent: 0;
  float: none;
  max-width: none;
  box-shadow: none;
}
#ldb ul,
#ldb li {
  list-style: none;
}
#ldb li::marker {
  content: none;
}
#ldb svg {
  max-width: none;
  display: block;
}
#ldb a {
  border: 0;
  padding: 0;
  background: none;
  color: var(--accent);
  text-decoration: underline;
  text-underline-offset: 4px;
  box-shadow: none;
}
#ldb a:hover {
  color: #fff;
}
#ldb a:focus-visible,
#ldb button:focus-visible,
#ldb summary:focus-visible {
  outline: 3px solid var(--head);
  outline-offset: 3px;
}
#ldb .ld-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
#ldb .ld-s {
  padding: clamp(34px, 4.6cqw, 58px) 0;
}
#ldb .ld-big {
  font: 400 clamp(38px, 5cqw, 62px)/0.96 var(--display);
  color: var(--text);
  text-wrap: balance;
}
#ldb .ld-sub {
  margin-top: 12px;
  max-width: 44em;
  font: 400 17px/1.6 var(--sans);
  color: #cfd8ee;
}
/* rupee and dollar: two radio buttons, no script needed */
#ldb .ld-cur {
  position: fixed;
  top: 50%;
  left: 0;
  width: 1px;
  height: 1px;
  margin: 0;
  opacity: 0;
  pointer-events: none;
}
#ld-inr:checked ~ .ld-in .ld-usd,
#ld-usd:checked ~ .ld-in .ld-inr {
  display: none !important;
}
#ldb .ld-tog {
  display: grid;
  grid-template-columns: 1fr 1fr;
  padding: 4px;
  border-radius: 12px;
  background: #d3dbee;
}
#ldb .ld-tog label {
  display: grid;
  place-items: center;
  min-height: 46px;
  padding: 6px 10px;
  border-radius: 9px;
  color: var(--ink);
  font: 600 15.5px/1.2 var(--sans);
  text-align: center;
  cursor: pointer;
}
#ld-inr:checked ~ .ld-in .ld-tog label[for="ld-inr"],
#ld-usd:checked ~ .ld-in .ld-tog label[for="ld-usd"] {
  background: var(--ink);
  color: #fff;
}
#ld-inr:focus-visible ~ .ld-in .ld-tog label[for="ld-inr"],
#ld-usd:focus-visible ~ .ld-in .ld-tog label[for="ld-usd"] {
  outline: 3px solid var(--head);
  outline-offset: 2px;
}
/* buttons */
#ldb .ld-cta,
#ldb .ld-cta:hover {
  display: grid;
  place-items: center;
  min-height: 60px;
  padding: 10px 28px;
  border-radius: 14px;
  background: var(--accent);
  color: var(--onaccent);
  font: 600 20px/1.2 var(--sans);
  text-align: center;
  text-decoration: none;
  box-shadow: 0 7px 0 color-mix(in srgb, var(--accent) 60%, #04101c);
  transition:
    transform 0.12s,
    box-shadow 0.12s;
}
#ldb .ld-cta:hover {
  transform: translateY(3px);
  box-shadow: 0 4px 0 color-mix(in srgb, var(--accent) 60%, #04101c);
}
#ldb .ld-cta:active {
  transform: translateY(7px);
  box-shadow: none;
}
#ldb .ld-ghost,
#ldb .ld-ghost:hover {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 11px;
  min-height: 60px;
  padding: 10px 20px;
  border: 2px solid #5a6b99;
  border-radius: 14px;
  color: #fff;
  font: 600 17px/1.2 var(--sans);
  text-decoration: none;
}
#ldb .ld-ghost:hover {
  border-color: var(--accent);
}
#ldb .ld-ghost svg {
  width: 20px;
  height: 20px;
  color: var(--accent);
}
#ldb .ld-row {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}
/* offer banner */
#ldb .ld-promo {
  display: flex;
  flex-wrap: wrap;
  gap: 14px 28px;
  align-items: center;
  margin: 8px 0 6px;
  padding: 17px 24px;
  background: var(--p);
  color: var(--ink);
  border-radius: 16px;
}
#ldb .ld-pct {
  padding-right: 28px;
  border-right: 2px solid rgba(14, 21, 39, 0.35);
  font: 400 clamp(56px, 6.4cqw, 76px)/0.86 var(--display);
  white-space: nowrap;
}
#ldb .ld-pct small {
  font-size: 0.5em;
}
#ldb .ld-ptext {
  flex: 1 1 190px;
}
#ldb .ld-b1 {
  font: 400 clamp(31px, 3.5cqw, 42px)/0.98 var(--display);
  text-wrap: balance;
}
#ldb .ld-b2 {
  margin-top: 5px;
  font: 600 16.5px/1.4 var(--sans);
}
#ldb .ld-cd {
  display: flex;
  gap: 9px;
}
#ldb .ld-cd div {
  text-align: center;
}
#ldb .ld-n {
  display: grid;
  place-items: center;
  overflow: hidden;
  min-width: 60px;
  height: 58px;
  padding: 0 6px;
  border-radius: 10px;
  background: var(--ink);
  color: var(--p);
  font: 400 42px/1 var(--display);
}
#ldb .ld-n i {
  grid-area: 1/1;
  font-style: normal;
  padding-top: 4px;
}
#ldb .ld-n .ld-out {
  animation: ldnout 0.38s cubic-bezier(0.6, 0, 0.8, 0.4) forwards;
}
#ldb .ld-n .ld-new {
  animation: ldnin 0.38s cubic-bezier(0.2, 0.7, 0.2, 1);
}
#ldb .ld-cd small {
  display: block;
  margin-top: 4px;
  font: 600 13px/1.2 var(--sans);
}
#ldb .ld-get,
#ldb .ld-get:hover {
  display: block;
  padding: 16px 22px;
  border-radius: 12px;
  background: var(--ink);
  color: var(--p);
  font: 600 16px/1.2 var(--sans);
  text-align: center;
  text-decoration: none;
  white-space: nowrap;
}
#ldb .ld-get:hover {
  text-decoration: underline;
}
@keyframes ldnout {
  to {
    transform: translateY(-110%);
  }
}
@keyframes ldnin {
  from {
    transform: translateY(110%);
  }
}
/* intro */
#ldb .ld-intro {
  display: grid;
  grid-template-columns: minmax(0, 56fr) minmax(0, 44fr);
  gap: clamp(20px, 3.4cqw, 44px);
  align-items: center;
  padding-top: 18px;
  padding-bottom: 18px;
}
#ldb .ld-parts {
  display: grid;
  grid-template-columns: var(--cols, 3fr minmax(0, 1.42fr));
  gap: clamp(18px, 3cqw, 38px);
  padding: 26px 0 2px;
}
#ldb .ld-part,
#ldb .ld-part:hover {
  display: block;
  color: var(--text);
  text-decoration: none;
}
#ldb .ld-ticks {
  display: grid;
  grid-template-columns: repeat(var(--n), 1fr);
  gap: 4px;
}
#ldb .ld-ticks i {
  height: 14px;
  background: var(--c);
}
#ldb .ld-part b {
  display: block;
  margin-top: 14px;
  font: 400 clamp(38px, 4.6cqw, 56px)/1 var(--display);
  color: #fff;
}
#ldb .ld-part + .ld-part b::before {
  content: "+ ";
  color: var(--head);
}
#ldb .ld-part b + span {
  display: block;
  margin-top: 5px;
  font: 400 17px/1.5 var(--sans);
  color: #cfd8ee;
}
#ldb a.ld-part:hover b {
  text-decoration: underline;
  text-decoration-thickness: 3px;
  text-underline-offset: 6px;
}
#ldb .ld-lead {
  font: 500 clamp(20px, 2.15cqw, 25px)/1.45 var(--sans);
}
#ldb .ld-intro .ld-row {
  margin-top: 26px;
}
/* outcomes */
#ldb .ld-outs {
  columns: 2;
  column-gap: clamp(28px, 5cqw, 72px);
  margin-top: 22px;
}
#ldb .ld-outs li {
  position: relative;
  break-inside: avoid;
  padding: 11px 0 11px 40px;
  font: 600 clamp(18px, 1.75cqw, 21px)/1.4 var(--sans);
  color: #fff;
}
#ldb .ld-outs li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 12px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--accent);
}
#ldb .ld-outs li::after {
  content: "";
  position: absolute;
  left: 8.5px;
  top: 17px;
  width: 5px;
  height: 10px;
  border: solid var(--onaccent);
  border-width: 0 2.6px 2.6px 0;
  transform: rotate(42deg);
}
/* details and price */
#ldb .ld-deal {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 420px);
  gap: clamp(24px, 4cqw, 56px);
  align-items: start;
  scroll-margin-top: 90px;
}
#ldb .ld-tb {
  width: 100%;
  margin-top: 18px;
  border-collapse: collapse;
  table-layout: auto;
}
#ldb .ld-tb tr {
  border-bottom: 1px solid var(--line);
  background: none;
}
#ldb .ld-tb th,
#ldb .ld-tb td {
  padding: 13px 0;
  vertical-align: top;
  border: 0;
  background: none;
  font: 600 17.5px/1.45 var(--sans);
  color: #fff;
}
#ldb .ld-tb th {
  width: 32%;
  padding-right: 18px;
  font-weight: 400;
  color: var(--soft);
}
#ldb .ld-card {
  padding: 26px 28px 24px;
  border-radius: 18px;
  background: var(--pale);
  color: var(--ink);
  scroll-margin-top: 90px;
}
#ldb .ld-card h2 {
  margin-bottom: 16px;
  font: 400 36px/1 var(--display);
  color: var(--ink);
}
#ldb .ld-price {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
  margin: 20px 0 18px;
  font: 400 30px/1 var(--display);
}
#ldb .ld-price strong {
  font: 400 66px/1 var(--display);
  color: var(--ink);
}
#ldb .ld-price del {
  color: #5d6885;
  text-decoration: line-through;
  text-decoration-color: var(--head);
  text-decoration-thickness: 2px;
}
#ldb .ld-save {
  padding: 8px 11px 7px;
  border-radius: 8px;
  background: #ffba5c;
  color: var(--ink);
  font: 600 16px/1 var(--sans);
}
#ldb .ld-fine {
  margin-top: 20px;
  font: 400 15px/1.5 var(--sans);
  color: #47547a;
}
#ldb .ld-fine a {
  color: #075e68;
}
#ldb .ld-fine a:hover {
  color: var(--ink);
}
/* demo */
#ldb .ld-demo {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 26px;
  align-items: center;
  scroll-margin-top: 80px;
}
#ldb .ld-vid,
#ldb .ld-vid:hover {
  position: relative;
  display: block;
  text-decoration: none;
  color: #fff;
}
#ldb .ld-vid > svg {
  width: 100%;
  height: auto;
  border-radius: 14px;
  outline: 2px solid var(--line);
  outline-offset: -2px;
  transition: outline-color 0.15s;
}
#ldb .ld-vid:hover > svg {
  outline-color: var(--accent);
}
#ldb .ld-vid b {
  display: block;
  margin-top: 10px;
  font: 600 18px/1.3 var(--sans);
  color: #fff;
}
#ldb .ld-play {
  position: absolute;
  left: 50%;
  top: calc((100% - 34px) / 2);
  display: grid;
  place-items: center;
  width: 70px;
  height: 70px;
  margin: -35px 0 0 -35px;
  border-radius: 50%;
  background: var(--head);
  color: #fff;
}
#ldb .ld-play svg {
  width: 32px;
  height: 32px;
  margin-left: 4px;
}
#ldb .ld-play::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid var(--head);
  animation: ldpul 2.2s ease-out infinite;
}
@keyframes ldpul {
  to {
    transform: scale(1.6);
    opacity: 0;
  }
}
/* contact */
#ldb .ld-contact {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
  gap: 22px clamp(24px, 4cqw, 56px);
  align-items: center;
  padding-top: 38px;
  padding-bottom: 38px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}
#ldb .ld-ways {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(228px, 1fr));
  gap: 12px;
}
#ldb .ld-way,
#ldb .ld-way:hover {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: 12px;
  align-items: center;
  min-height: 72px;
  padding: 12px 14px;
  border-radius: 14px;
  background: #17233f;
  color: #fff;
  text-decoration: none;
}
#ldb .ld-way:hover {
  background: #22305a;
}
#ldb .ld-way svg {
  grid-row: 1/3;
  width: 28px;
  height: 28px;
  color: var(--accent);
}
#ldb .ld-way span {
  font: 400 14.5px/1.3 var(--sans);
  color: var(--soft);
}
#ldb .ld-way b {
  font: 600 16px/1.35 var(--sans);
  overflow-wrap: anywhere;
}
#ldb .ld-way b:only-of-type:last-child {
  align-self: start;
}
/* curriculum */
#ldb .ld-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 22px;
}
#ldb .ld-tools {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
#ldb .ld-tool,
#ldb .ld-tool:hover,
#ldb .ld-tool:focus {
  padding: 10px 16px;
  border: 2px solid #5a6b99;
  border-radius: 12px;
  background: none;
  color: #fff;
  box-shadow: none;
  font: 600 15px/1.2 var(--sans);
  letter-spacing: normal;
  text-transform: none;
  cursor: pointer;
}
#ldb .ld-tool:hover {
  border-color: var(--accent);
}
#ldb .ld-track {
  display: grid;
  grid-template-columns: repeat(var(--weeks, 21), 1fr);
  gap: 4px;
  max-width: calc(var(--weeks, 21) * 64px);
  margin-top: 28px;
}
#ldb .ld-track a {
  display: grid;
  place-items: center;
  height: 42px;
  background: var(--c);
  color: #0e1527;
  font: 400 21px/1 var(--display);
  text-decoration: none;
}
#ldb .ld-track a:hover {
  color: #0e1527;
  outline: 2px solid #fff;
}
#ldb .ld-mod {
  padding-top: 74px;
}
#ldb .ld-mhead {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 31%);
  gap: 30px;
  align-items: end;
  margin-bottom: 26px;
}
#ldb .ld-banner {
  padding: 26px 28px 22px;
  background: var(--c);
  color: #0e1527;
  box-shadow: 0 14px 0 color-mix(in srgb, var(--c) 45%, #0e1527);
}
#ldb .ld-banner h2 {
  font: 400 clamp(36px, 5cqw, 64px)/0.94 var(--display);
  text-wrap: balance;
}
#ldb .ld-banner p {
  margin-top: 12px;
  font: 500 17px/1.5 var(--sans);
  max-width: 42em;
}
#ldb .ld-state {
  min-width: 0;
  margin-top: -40px;
}
#ldb .ld-week {
  display: grid;
  grid-template-columns: minmax(0, 42fr) minmax(0, 58fr);
  gap: clamp(22px, 3.8cqw, 52px);
  align-items: start;
  padding: 40px 0;
  border-bottom: 1px solid var(--line);
  scroll-margin-top: 90px;
}
#ldb .ld-week h3 {
  font: 600 clamp(20px, 2.1cqw, 25px)/1.3 var(--sans);
  color: #fff;
  text-wrap: balance;
}
#ldb .ld-no {
  display: block;
  margin-bottom: 8px;
  font: 400 30px/1 var(--display);
  color: var(--c);
}
#ldb .ld-week h4 {
  margin: 22px 0 4px;
  font: 600 16px/1.4 var(--sans);
  color: var(--c);
}
#ldb .ld-proj li {
  position: relative;
  padding: 6px 0 6px 34px;
  font: 500 16px/1.5 var(--sans);
  color: var(--text);
}
#ldb .ld-proj li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 7px;
  width: 22px;
  height: 25px;
  background: var(--c);
  clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
}
#ldb .ld-proj li::after {
  content: "";
  position: absolute;
  left: 0;
  top: 7px;
  width: 22px;
  height: 25px;
  background: linear-gradient(90deg, rgba(14, 21, 39, 0.42) 50%, rgba(14, 21, 39, 0.66) 50%);
  clip-path: polygon(0 25%, 50% 50%, 100% 25%, 100% 75%, 50% 100%, 0 75%);
}
#ldb details {
  margin-top: 18px;
}
#ldb summary {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  font: 600 16px/1.4 var(--sans);
  color: var(--c);
  cursor: pointer;
  list-style: none;
}
#ldb summary::-webkit-details-marker {
  display: none;
}
#ldb summary::before {
  content: "+";
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border: 2px solid var(--c);
  font: 600 18px/1 var(--code);
}
#ldb details[open] summary::before {
  content: "-";
}
#ldb summary:hover {
  text-decoration: underline;
  text-underline-offset: 5px;
}
#ldb .ld-topics {
  margin-top: 8px;
}
#ldb .ld-topics li {
  position: relative;
  padding: 5px 0 5px 22px;
  font: 400 15.5px/1.6 var(--code);
  color: #cfd8ee;
}
#ldb .ld-topics li::before {
  content: "";
  position: absolute;
  left: 0;
  top: 14px;
  width: 9px;
  height: 2px;
  background: var(--c, var(--accent));
}
#ldb .ld-topics b {
  font-weight: 600;
  color: #fff;
}
/* second price, instructor, own sections */
#ldb .ld-join {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 420px);
  gap: clamp(24px, 4cqw, 56px);
  align-items: center;
}
#ldb .ld-who {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 26px clamp(28px, 6cqw, 80px);
  align-items: end;
}
#ldb .ld-who h2 {
  font: 400 clamp(48px, 8.4cqw, 104px)/0.88 var(--display);
  color: var(--text);
}
#ldb .ld-who h2 span {
  display: block;
  font-size: 0.36em;
  line-height: 1.15;
  color: var(--head);
}
#ldb .ld-who p + p {
  margin-top: 14px;
}
#ldb .ld-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 26px;
  font: 600 16px/1.5 var(--sans);
}
#ldb .ld-own {
  max-width: 860px;
}
#ldb .ld-own .ld-topics {
  margin-top: 16px;
}
#ldb .ld-own .ld-topics li {
  font-family: var(--sans);
  font-size: 17px;
}
#ldb .ld-own .ld-cta {
  display: inline-grid;
  margin-top: 24px;
}
/* bar that follows the reader */
#ldb .ld-bar {
  position: sticky;
  bottom: 0;
  z-index: 5;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  margin-top: 20px;
  padding: 10px 14px 12px 20px;
  border-radius: 16px 16px 0 0;
  background: #1b2a50;
  transition:
    transform 0.25s,
    opacity 0.25s;
}
#ldb .ld-bar.ld-hide {
  transform: translateY(110%);
  opacity: 0;
  pointer-events: none;
}
#ldb .ld-bar p {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 12px;
  font: 400 34px/1 var(--display);
  color: #fff;
}
#ldb .ld-bar del {
  font-size: 22px;
  color: var(--soft);
  text-decoration-color: var(--head);
}
#ldb .ld-bar .ld-cta {
  min-height: 48px;
  padding: 8px 26px;
  font-size: 17px;
  box-shadow: none;
}
#ldb .ld-bar .ld-cta:hover {
  transform: none;
}
/* drawings */
#ldb .ld-plat,
#ldb .ld-anim {
  display: block;
  width: 100%;
  height: auto;
}
#ldb .ld-plat {
  overflow: visible;
}
#ldb .ld-anim {
  max-width: 540px;
  margin: 0 auto;
  overflow: hidden;
}
#ldb svg text {
  font-family: var(--code);
  font-weight: 600;
  letter-spacing: 0;
}
#ldb .ld-plat text {
  font-size: 16px;
}
#ldb .ld-plat .ld-lm {
  font-size: 26px;
  font-weight: 700;
}
#ldb .ld-nl {
  animation: ldnew 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
}
@keyframes ldnew {
  0%,
  46%,
  100% {
    transform: none;
  }
  62%,
  80% {
    transform: translateY(-30px);
  }
}
#ldb .ld-ly {
  animation: ldland 1.1s cubic-bezier(0.2, 0.9, 0.25, 1) both;
}
#ldb .ld-ly[data-ly="2"] {
  --d: -34px;
}
#ldb .ld-ly[data-ly="3"] {
  --d: -60px;
}
#ldb .ld-ly[data-ly="4"] {
  --d: -84px;
}
#ldb .ld-ly[data-ly="5"] {
  --d: -112px;
}
#ldb .ld-ly[data-ly="6"] {
  --d: -140px;
}
#ldb .ld-ly[data-ly="7"] {
  --d: -168px;
}
#ldb .ld-ly[data-ly="8"] {
  --d: -196px;
}
@keyframes ldland {
  from {
    transform: translateY(var(--d, 0));
  }
}
#ldb .ld-flow {
  stroke-dasharray: 8 8;
  animation: ldflow 1s linear infinite;
}
#ldb .ld-fl {
  animation: ldbob 4.5s ease-in-out infinite alternate;
}
#ldb .ld-pk {
  opacity: 0;
  animation: ldbelt 7.5s linear infinite;
}
#ldb .ld-p2 {
  animation-delay: -2.5s;
}
#ldb .ld-p3 {
  animation-delay: -5s;
}
#ldb .ld-scan {
  animation: ldscan 9s ease-in-out infinite alternate;
}
#ldb .ld-off * {
  animation-play-state: paused !important;
}
#ldb.ld-still * {
  animation-play-state: paused !important;
}
@keyframes ldflow {
  to {
    stroke-dashoffset: -16;
  }
}
@keyframes ldbob {
  to {
    transform: translateY(-9px);
  }
}
@keyframes ldbelt {
  0% {
    opacity: 0;
    transform: none;
  }
  8% {
    opacity: 1;
  }
  88% {
    opacity: 1;
  }
  100% {
    opacity: 0;
    transform: translate(155px, -90px);
  }
}
@keyframes ldscan {
  from {
    transform: translateY(-12px);
  }
  to {
    transform: translateY(-262px);
  }
}
@media (prefers-reduced-motion: reduce) {
  #ldb * {
    animation: none !important;
    transition: none !important;
  }
}
/* tablets and narrow columns */
@container (max-width:1000px) {
  #ldb .ld-hero .ld-lbs {
    display: none;
  }
  #ldb .ld-deal {
    grid-template-columns: minmax(0, 1fr) minmax(0, 372px);
  }
  #ldb .ld-card {
    padding: 22px 20px;
  }
  #ldb .ld-price {
    gap: 4px 10px;
    font-size: 27px;
  }
  #ldb .ld-price strong {
    font-size: 58px;
  }
  #ldb .ld-save {
    padding: 7px 9px 6px;
    font-size: 15px;
  }
}
@container (max-width:900px) {
  #ldb .ld-get {
    flex: 1 0 100%;
  }
}
/* phones */
@container (max-width:680px) {
  #ldb .ld-intro,
  #ldb .ld-deal,
  #ldb .ld-demo,
  #ldb .ld-contact,
  #ldb .ld-week,
  #ldb .ld-join,
  #ldb .ld-who,
  #ldb .ld-mhead {
    grid-template-columns: minmax(0, 1fr);
  }
  #ldb .ld-promo {
    flex-direction: column;
    align-items: stretch;
    flex-wrap: nowrap;
    gap: 14px;
    padding: 22px 16px 16px;
  }
  #ldb .ld-ptext {
    flex: none;
  }
  #ldb .ld-get {
    flex: none;
  }
  #ldb .ld-promo p {
    text-align: center;
  }
  #ldb .ld-pct {
    padding: 0;
    border: 0;
    font-size: 84px;
  }
  #ldb .ld-cd {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }
  #ldb .ld-n {
    min-width: 0;
    height: 60px;
  }
  #ldb .ld-lead {
    font-size: 19.5px;
  }
  #ldb .ld-parts {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    padding: 26px 0 4px;
  }
  #ldb .ld-ticks {
    grid-template-columns: repeat(var(--n), minmax(0, calc((100% - 80px) / 21)));
  }
  #ldb .ld-part b {
    margin-top: 10px;
    font-size: 42px;
  }
  #ldb .ld-intro .ld-row {
    display: grid;
    gap: 14px;
  }
  #ldb .ld-hero {
    max-width: 330px;
    margin: 0 auto;
  }
  #ldb .ld-outs {
    columns: 1;
    margin-top: 14px;
  }
  #ldb .ld-outs li {
    padding: 9px 0 9px 38px;
    font-size: 18px;
  }
  #ldb .ld-outs li::before {
    top: 9px;
  }
  #ldb .ld-outs li::after {
    top: 14px;
  }
  #ldb .ld-tb th {
    width: 36%;
    font-size: 16px;
  }
  #ldb .ld-tb td {
    font-size: 16.5px;
  }
  #ldb .ld-price strong {
    font-size: 56px;
  }
  #ldb .ld-ways {
    grid-template-columns: minmax(0, 1fr);
  }
  #ldb .ld-track {
    grid-template-columns: repeat(7, 1fr);
  }
  #ldb .ld-track a {
    height: 46px;
  }
  #ldb .ld-mod {
    padding-top: 58px;
  }
  #ldb .ld-state {
    order: -1;
    max-width: 340px;
    width: 100%;
    margin: 0 auto -4px;
  }
  #ldb .ld-week {
    padding: 30px 0 34px;
    gap: 16px;
  }
  #ldb .ld-bar {
    padding: 9px 10px 11px 16px;
  }
  #ldb .ld-bar p {
    font-size: 30px;
  }
  #ldb .ld-bar del {
    font-size: 19px;
  }
}
#ldb .ld-week.ld-noart {
  grid-template-columns: minmax(0, 1fr);
}
#ldb .ld-deal.ld-nocard {
  grid-template-columns: minmax(0, 1fr);
}
#ldb .ld-deal.ld-solo {
  grid-template-columns: minmax(0, 520px);
  justify-content: center;
}
#ldb .ld-who h2 b,
#ldb .ld-bar strong {
  font-weight: 400;
}
`;
