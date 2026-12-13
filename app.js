/**
 * Shila — Obsidian Glass chat widget.
 * Self-contained: injects its own fonts and scoped CSS. No build step.
 * Loaded on blacklotusshilajit.com via jsDelivr.
 *
 * Security (PR #1): bot text is escaped before the two known links are
 * restored; product fields are text nodes; add-to-cart paths are checked
 * before navigation. Nothing untrusted is assigned with innerHTML.
 */

var chatEndpointURL = "https://us-central1-teak-formula-418902.cloudfunctions.net/black-lotus-shilajit-chat";

var chatList = [{
    role: "bot",
    text: "Hi there! What do you want to know about Black Lotus Shilajit?"
}];

var shilaPaintedCount = 0;

var SHILA_CHIPS = ["What is it?", "How do I take it?", "Health benefits?"];

var SHILA_FONT_HREF = "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,500..600,0..100&family=Inter:wght@400;500;600&family=Geist+Mono:wght@400;500;600&display=swap";

var SHILA_CSS = `
#shila-root{
  --spring:linear(0,.009,.035 2.1%,.141,.281 6.7%,.723 12.9%,.938 16.7%,1.017,1.077,1.121,1.149 24.3%,1.159,1.163 27%,1.154,1.129 32.8%,1.051 39.6%,1.017 43.1%,.991,.977 51%,.974 53.8%,.975 57.1%,.997 69.8%,1.003 76.9%,1);
  --ease-out:cubic-bezier(.2,.8,.2,1);
  --font-display:"Fraunces",Georgia,serif;
  --font-ui:"Inter",system-ui,sans-serif;
  --font-mono:"Geist Mono",ui-monospace,monospace;
  --text:#F3EDE2;
  --muted:#9C9488;
  --accent:#C9A35B;
  --gold-hi:#E8CB8A;
  --gold-deep:#8A6A2F;
  --ok:#7FA37A;
  --price:#E8CB8A;
  --panel-r:24px;
  --bubble-r:18px;
  --card-r:16px;
  --pw:408px;
  --panel-bg:radial-gradient(90% 55% at 0% 0%,rgba(232,203,138,.16),transparent 62%),radial-gradient(70% 45% at 100% 100%,rgba(138,106,47,.14),transparent 70%),rgba(28,24,18,.55);
  --panel-filter:blur(24px) saturate(140%) brightness(.62);
  --panel-edge:rgba(255,236,200,.14);
  --panel-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 24px 80px rgba(0,0,0,.6),0 2px 0 rgba(255,236,200,.04);
  --hairline:linear-gradient(90deg,transparent,rgba(255,236,200,.18) 20%,rgba(255,236,200,.18) 80%,transparent);
  --l:60px;
  --gap:24px;
  position:fixed !important;
  inset:0;
  z-index:2147483000 !important;
  pointer-events:none;
  color:var(--text);
  font-family:var(--font-ui);
  font-weight:400;
  font-size:14.5px;
  line-height:1.45;
  letter-spacing:normal;
  text-transform:none;
  -webkit-font-smoothing:antialiased;
  color-scheme:dark;
}
#shila-root *,#shila-root *::before,#shila-root *::after{box-sizing:border-box}
#shila-root *{margin:0;padding:0;letter-spacing:normal;text-transform:none}
#shila-root > *{pointer-events:auto}
#shila-root button{
  font-family:var(--font-ui);
  font-size:inherit;
  font-weight:inherit;
  font-style:normal;
  line-height:inherit;
  color:inherit;
  background:none;
  border:0;
  border-radius:0;
  box-shadow:none;
  padding:0;
  margin:0;
  min-width:0;
  min-height:0;
  appearance:none;
  -webkit-appearance:none;
  cursor:pointer;
  text-align:center;
  text-transform:none;
  letter-spacing:normal;
  -webkit-tap-highlight-color:transparent;
}
#shila-root input{
  font-family:var(--font-ui);
  font-size:15px;
  font-weight:400;
  line-height:1.4;
  color:var(--text);
  background:transparent;
  border:0;
  border-radius:0;
  box-shadow:none;
  outline:none;
  margin:0;
  padding:0;
  min-width:0;
  appearance:none;
  -webkit-appearance:none;
  text-transform:none;
  letter-spacing:normal;
}
#shila-root h2,#shila-root h3,#shila-root p{color:inherit;font-style:normal}
#shila-root a{color:inherit;text-decoration:none}
#shila-root img{max-width:none;height:auto;border:0;vertical-align:middle}
#shila-root svg{display:block}
#shila-root .shila-ico{width:24px;height:24px}
#shila-root button:focus-visible,
#shila-root a:focus-visible,
#shila-root .shila-launcher:focus-visible{
  outline:2px solid var(--accent);
  outline-offset:3px;
}
#shila-root .shila-form input:focus-visible{outline:none}

#shila-root .shila-launcher{
  position:fixed !important;
  z-index:2;
  right:var(--gap);
  bottom:var(--gap);
  width:var(--l);
  height:var(--l);
  display:grid;
  place-items:center;
  border-radius:50%;
  isolation:isolate;
  color:var(--gold-hi);
  box-shadow:0 8px 32px rgba(201,163,91,.25),0 2px 8px rgba(0,0,0,.4);
  transition:transform .5s var(--spring),box-shadow .3s,opacity .25s;
}
#shila-root .shila-launcher:hover{transform:scale(1.06);box-shadow:0 10px 44px rgba(232,203,138,.45),0 2px 8px rgba(0,0,0,.4)}
#shila-root .shila-launcher:active{transform:scale(.94)}
#shila-root .shila-ring,
#shila-root .shila-face{position:absolute;border-radius:inherit}
#shila-root .shila-ring{
  inset:0;
  z-index:-2;
  background:conic-gradient(#8A6A2F,#E8CB8A,#C9A35B,#8A6A2F);
  animation:shila-spin 8s linear infinite;
  box-shadow:0 0 14px rgba(232,203,138,.35);
}
#shila-root .shila-face{
  inset:2.5px;
  z-index:-1;
  background:radial-gradient(90% 90% at 30% 15%,rgba(255,236,200,.22),transparent 62%),rgba(18,15,11,.78);
  -webkit-backdrop-filter:blur(20px) saturate(140%) brightness(.45);
  backdrop-filter:blur(20px) saturate(140%) brightness(.45);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.12);
}
#shila-root .shila-launcher .shila-ico{
  position:absolute;
  width:28px;
  height:28px;
  color:var(--gold-hi);
  filter:drop-shadow(0 0 8px rgba(232,203,138,.5));
  transition:transform .45s var(--spring),opacity .2s;
}
#shila-root .shila-ico-close{opacity:0;transform:rotate(-90deg) scale(.5)}
#shila-root[data-state="open"] .shila-ico-lotus{opacity:0;transform:rotate(90deg) scale(.5)}
#shila-root[data-state="open"] .shila-launcher .shila-ico-close{opacity:1;transform:none}
#shila-root .shila-badge{
  position:absolute;
  top:-2px;
  right:-2px;
  min-width:20px;
  height:20px;
  padding:0 5px;
  border-radius:10px;
  display:grid;
  place-items:center;
  background:linear-gradient(135deg,#E8CB8A,#C9A35B);
  color:#1A1610;
  font-family:var(--font-ui);
  font-weight:700;
  font-size:11px;
  line-height:1;
  letter-spacing:0;
  text-transform:none;
  transition:transform .3s var(--spring),opacity .2s;
}
#shila-root[data-state="open"] .shila-badge{opacity:0;transform:scale(0)}
#shila-root[data-state="open"] .shila-launcher{
  opacity:0;
  pointer-events:none;
  transform:scale(.4) !important;
  animation:none !important;
}

#shila-root .shila-glow{
  position:fixed !important;
  z-index:0;
  right:-160px;
  bottom:-180px;
  width:760px;
  height:760px;
  border-radius:50%;
  pointer-events:none !important;
  opacity:0;
  background:radial-gradient(closest-side,rgba(214,150,60,.62),rgba(150,92,28,.34) 50%,transparent 74%);
  filter:blur(30px);
  transition:opacity .8s;
}
#shila-root[data-state="open"] .shila-glow{opacity:1}

#shila-root .shila-panel{
  position:fixed !important;
  z-index:1;
  right:var(--gap);
  bottom:var(--gap);
  width:min(var(--pw),calc(100vw - 32px));
  height:min(780px,calc(100vh - var(--gap) - 14px));
  height:min(780px,calc(100dvh - var(--gap) - 14px));
  display:flex;
  flex-direction:column;
  overflow:hidden;
  border-radius:var(--panel-r);
  background:var(--panel-bg);
  -webkit-backdrop-filter:var(--panel-filter);
  backdrop-filter:var(--panel-filter);
  border:1px solid var(--panel-edge);
  box-shadow:var(--panel-shadow);
  color:var(--text);
  transform-origin:calc(100% - 30px) calc(100% - 30px);
  transition:transform .65s var(--spring),opacity .22s,visibility 0s;
}
#shila-root[data-state="closed"] .shila-panel{
  opacity:0;
  visibility:hidden;
  transform:scale(.55) translateY(24px);
  pointer-events:none;
  transition:transform .3s var(--ease-out),opacity .2s,visibility 0s .3s;
}
#shila-root .shila-panel::before{
  content:"";
  position:absolute;
  inset:0;
  pointer-events:none;
  border-radius:inherit;
  z-index:3;
  box-shadow:inset 0 0 0 1px rgba(255,236,200,.05);
  background:linear-gradient(160deg,rgba(255,236,200,.08),transparent 28%);
}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){
  #shila-root .shila-panel{background:rgba(22,19,14,.94)}
}

#shila-root .shila-head,
#shila-root .shila-foot{position:relative;z-index:2;flex:none}
#shila-root .shila-head{
  display:flex;
  align-items:center;
  gap:12px;
  padding:12px 8px 10px 18px;
}
#shila-root .shila-head::after{
  content:"";
  position:absolute;
  left:18px;
  right:18px;
  bottom:0;
  height:1px;
  background:var(--hairline);
}
#shila-root .shila-avatar{
  flex:none;
  width:42px;
  height:42px;
  border-radius:50%;
  display:grid;
  place-items:center;
  background:radial-gradient(circle at 30% 25%,rgba(255,236,200,.18),rgba(255,236,200,.04));
  box-shadow:inset 0 0 0 1px rgba(232,203,138,.45),0 0 18px rgba(201,163,91,.22);
  color:var(--gold-hi);
}
#shila-root .shila-avatar .shila-ico{width:22px;height:22px}
#shila-root .shila-titles{min-width:0}
#shila-root .shila-titles h2{
  font-family:var(--font-display);
  font-weight:500;
  font-size:22px;
  line-height:1.1;
  letter-spacing:-.005em;
  font-variation-settings:"SOFT" 100,"opsz" 48;
  color:var(--text);
}
#shila-root .shila-status{
  display:flex;
  align-items:center;
  gap:7px;
  margin-top:6px;
  font-family:var(--font-mono);
  font-weight:500;
  font-size:10.5px;
  line-height:1;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:var(--muted);
}
#shila-root .shila-dot{
  width:7px;
  height:7px;
  border-radius:50%;
  background:var(--ok);
  flex:none;
  animation:shila-pulse 2.4s infinite;
}
@keyframes shila-pulse{
  0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ok) 60%,transparent)}
  70%,100%{box-shadow:0 0 0 7px transparent}
}
#shila-root .shila-close{
  margin-left:auto;
  flex:none;
  width:44px;
  height:44px;
  border-radius:50%;
  display:grid;
  place-items:center;
  color:var(--muted);
  transition:background .2s,color .2s,transform .4s var(--spring);
}
#shila-root .shila-close:hover{color:var(--text);background:rgba(255,255,255,.07)}
#shila-root .shila-close:active{transform:scale(.92)}
#shila-root .shila-close .shila-ico{width:20px;height:20px}

#shila-root .shila-scroll{
  position:relative;
  z-index:1;
  flex:1;
  min-height:0;
  min-width:0;
  overflow-y:auto;
  overflow-x:hidden;
  overscroll-behavior:contain;
  padding:14px 16px 8px;
  display:flex;
  flex-direction:column;
  gap:10px;
  scrollbar-width:none;
  scroll-behavior:smooth;
  -webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 22px);
  mask-image:linear-gradient(to bottom,transparent 0,#000 22px);
}
#shila-root .shila-scroll::-webkit-scrollbar{display:none;width:0;height:0}
#shila-root .shila-thread{
  display:flex;
  flex-direction:column;
  gap:10px;
  margin-top:auto;
  width:100%;
  min-width:0;
}
#shila-root .shila-msg{
  max-width:86%;
  padding:10px 14px;
  font-family:var(--font-ui);
  font-size:14.5px;
  font-weight:400;
  line-height:1.45;
  letter-spacing:normal;
  text-transform:none;
  border-radius:var(--bubble-r);
  overflow-wrap:anywhere;
  user-select:text;
}
#shila-root .shila-fresh{
  animation:shila-glass-in .5s var(--spring) backwards;
  animation-delay:calc(var(--i,0) * 110ms);
}
#shila-root .shila-msg-bot{align-self:flex-start;border-bottom-left-radius:6px}
#shila-root .shila-msg-user{align-self:flex-end;border-bottom-right-radius:6px}
#shila-root .shila-msg-bot{
  background:linear-gradient(180deg,rgba(255,255,255,.075),rgba(255,255,255,.035));
  border:1px solid rgba(255,236,200,.12);
  -webkit-backdrop-filter:blur(12px);
  backdrop-filter:blur(12px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 6px 20px rgba(0,0,0,.18);
  color:var(--text);
}
#shila-root .shila-msg-user{
  background:linear-gradient(135deg,#E8CB8A,#C9A35B);
  color:#1A1610;
  font-weight:500;
  border:0;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 8px 22px rgba(201,163,91,.28);
}
@keyframes shila-glass-in{
  from{opacity:0;transform:translateY(8px) scale(.97);filter:blur(4px)}
  to{opacity:1;transform:none;filter:blur(0)}
}
#shila-root .shila-chat-link{
  color:var(--gold-hi);
  text-decoration:underline;
  text-underline-offset:2px;
}
#shila-root .shila-chat-link:hover{color:#fff}

#shila-root .shila-typing{
  display:none;
  align-self:flex-start;
  align-items:center;
  gap:5px;
  padding:15px 16px;
  width:auto;
}
#shila-root.shila-is-typing .shila-typing{display:flex}
#shila-root .shila-typing i{
  display:block;
  width:6px;
  height:6px;
  border-radius:50%;
  background:linear-gradient(#E8CB8A,#C9A35B);
  box-shadow:0 0 8px rgba(232,203,138,.6);
  animation:shila-wave 1.1s infinite ease-in-out;
  font-style:normal;
}
#shila-root .shila-typing i:nth-child(2){animation-delay:.14s}
#shila-root .shila-typing i:nth-child(3){animation-delay:.28s}
@keyframes shila-wave{
  0%,60%,100%{transform:translateY(0);opacity:.5}
  30%{transform:translateY(-5px);opacity:1}
}

#shila-root .shila-cards{
  margin:0 -16px;
  padding:2px 16px 8px;
  display:flex;
  gap:10px;
  overflow-x:auto;
  scroll-snap-type:x mandatory;
  scroll-padding:0 16px;
  scrollbar-width:none;
  flex:none;
  width:auto;
  min-width:0;
  align-self:stretch;
}
#shila-root .shila-cards::-webkit-scrollbar{display:none;width:0;height:0}
#shila-root .shila-pcard{
  position:relative;
  flex:0 0 148px;
  min-width:0;
  max-width:100%;
  scroll-snap-align:start;
  display:flex;
  flex-direction:column;
  border-radius:var(--card-r);
  background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,.03));
  border:1px solid rgba(255,236,200,.13);
  -webkit-backdrop-filter:blur(10px);
  backdrop-filter:blur(10px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.07),0 10px 28px rgba(0,0,0,.28);
  transition:transform .45s var(--spring),box-shadow .3s;
  color:var(--text);
}
#shila-root .shila-pcard-img{
  position:relative;
  flex:none;
  width:calc(100% - 12px);
  max-width:100%;
  min-width:0;
  height:auto;
  aspect-ratio:1/1;
  margin:6px 6px 0;
  border-radius:11px;
  display:grid;
  place-items:center;
  overflow:hidden;
  background:radial-gradient(75% 75% at 50% 42%,rgba(214,160,70,.42),rgba(110,72,24,.28) 48%,#0E0C09 100%);
  box-shadow:inset 0 0 0 1px rgba(255,236,200,.07);
  color:var(--gold-hi);
}
#shila-root .shila-pcard-img::after{
  content:"";
  position:absolute;
  inset:0;
  background:radial-gradient(120% 90% at 50% 130%,rgba(0,0,0,.55),transparent 60%);
  z-index:2;
  pointer-events:none;
}
#shila-root .shila-pcard-img img{
  position:absolute;
  inset:9%;
  width:82%;
  height:82%;
  max-width:100%;
  max-height:100%;
  min-width:0;
  object-fit:contain;
  z-index:1;
  filter:drop-shadow(0 8px 14px rgba(0,0,0,.55));
  transition:transform .6s var(--spring);
}
/* A touch that starts on the photo sticks :hover on iOS and would scale the
   image for the rest of the scroll. Zoom only for a real mouse. */
#shila-root .shila-pcard:active .shila-pcard-img img{transform:none}
@media (hover:hover) and (pointer:fine){
  #shila-root .shila-pcard:hover{
    transform:translateY(-2px);
    box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 14px 34px rgba(0,0,0,.36),0 0 0 1px rgba(232,203,138,.28);
  }
  #shila-root .shila-pcard:hover .shila-pcard-img img{transform:scale(1.05)}
  #shila-root .shila-pcard:active .shila-pcard-img img,
  #shila-root .shila-pcard:active:hover .shila-pcard-img img{transform:none}
}
#shila-root .shila-ph{
  position:relative;
  z-index:3;
  width:46%;
  height:46%;
  display:grid;
  place-items:center;
  color:var(--gold-hi);
  filter:drop-shadow(0 0 10px rgba(232,203,138,.45));
}
#shila-root .shila-ph .shila-ico{width:100%;height:100%}
#shila-root .shila-pcard-body{
  padding:8px 11px 11px;
  display:flex;
  flex-direction:column;
  flex:1;
  min-width:0;
}
#shila-root .shila-pname{
  display:block;
  font-family:var(--font-display);
  font-weight:500;
  font-size:15.5px;
  line-height:1.2;
  letter-spacing:normal;
  text-transform:none;
  color:var(--text);
  font-variation-settings:"SOFT" 40,"opsz" 36;
}
#shila-root a.shila-pname:hover{color:var(--gold-hi)}
#shila-root .shila-pmeta{
  margin-top:5px;
  font-family:var(--font-mono);
  font-weight:500;
  font-size:10.5px;
  line-height:1.3;
  letter-spacing:.06em;
  color:var(--muted);
}
#shila-root .shila-pprice{
  margin:6px 0 8px;
  font-family:var(--font-mono);
  font-weight:500;
  font-size:14px;
  line-height:1;
  letter-spacing:.04em;
  color:var(--price);
}
#shila-root .shila-pprice small{
  font-size:10px;
  letter-spacing:.14em;
  text-transform:uppercase;
  color:var(--muted);
  margin-right:4px;
  font-weight:500;
}
#shila-root .shila-atc{
  position:relative;
  margin-top:auto;
  min-height:44px;
  width:100%;
  display:flex;
  align-items:center;
  justify-content:center;
  gap:8px;
  border-radius:999px;
  background:linear-gradient(135deg,#E8CB8A,#C9A35B);
  color:#1A1610;
  font-family:var(--font-ui);
  font-weight:600;
  font-size:13px;
  line-height:1;
  letter-spacing:normal;
  text-transform:none;
  overflow:hidden;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 6px 16px rgba(201,163,91,.28);
  transition:transform .35s var(--spring),box-shadow .3s,background .3s;
}
#shila-root .shila-atc:hover{box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 8px 22px rgba(232,203,138,.45)}
#shila-root .shila-atc:active{transform:scale(.95)}
#shila-root .shila-atc .shila-ico{width:16px;height:16px}
#shila-root .shila-ico-check{display:none}
#shila-root .shila-atc::after{
  content:"";
  position:absolute;
  inset:0;
  transform:translateX(-120%) skewX(-18deg);
  background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.55) 50%,transparent 70%);
  pointer-events:none;
}
#shila-root .shila-added .shila-atc{
  background:linear-gradient(135deg,#9FC299,#7FA37A);
}
#shila-root .shila-added .shila-atc::after{animation:shila-shimmer .9s var(--ease-out)}
@keyframes shila-shimmer{to{transform:translateX(120%) skewX(-18deg)}}
#shila-root .shila-added .shila-ico-cart{display:none}
#shila-root .shila-added .shila-ico-check{display:block;animation:shila-pop .5s var(--spring)}
@keyframes shila-pop{from{transform:scale(0) rotate(-30deg)}to{transform:none}}
@keyframes shila-spin{to{transform:rotate(360deg)}}

#shila-root .shila-foot{padding:2px 14px 14px}
#shila-root .shila-chips{
  display:flex;
  gap:8px;
  overflow-x:auto;
  margin:0 -14px;
  padding:4px 16px 8px;
  scrollbar-width:none;
}
#shila-root .shila-chips::-webkit-scrollbar{display:none;width:0;height:0}
#shila-root .shila-chip{
  flex:none;
  min-height:44px;
  padding:0 15px;
  display:inline-flex;
  align-items:center;
  border-radius:999px;
  background:rgba(255,255,255,.055);
  border:1px solid rgba(255,236,200,.16);
  color:var(--text);
  font-family:var(--font-ui);
  font-size:13px;
  font-weight:400;
  line-height:1;
  white-space:nowrap;
  -webkit-backdrop-filter:blur(8px);
  backdrop-filter:blur(8px);
  transition:transform .35s var(--spring),background .2s,border-color .2s;
}
#shila-root .shila-chip:hover{background:rgba(232,203,138,.12);border-color:rgba(232,203,138,.4)}
#shila-root .shila-chip:active{transform:scale(.94)}
#shila-root .shila-form{
  display:flex;
  align-items:center;
  gap:6px;
  padding:5px 5px 5px 18px;
  min-height:56px;
  border-radius:999px;
  background:rgba(10,8,6,.42);
  border:1px solid rgba(255,236,200,.14);
  box-shadow:inset 0 2px 8px rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.04);
  transition:border-color .25s,box-shadow .25s;
}
#shila-root .shila-form:focus-within{
  border-color:rgba(232,203,138,.55);
  box-shadow:inset 0 2px 8px rgba(0,0,0,.3),0 0 0 4px rgba(201,163,91,.14);
}
#shila-root .shila-form input{flex:1;height:44px;background:transparent}
#shila-root .shila-form input::placeholder{color:var(--muted);opacity:1}
#shila-root .shila-send{
  flex:none;
  width:44px;
  height:44px;
  border-radius:50%;
  display:grid;
  place-items:center;
  background:linear-gradient(135deg,#E8CB8A,#C9A35B);
  color:#1A1610;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 4px 14px rgba(201,163,91,.35);
  transition:transform .4s var(--spring),filter .2s;
}
#shila-root .shila-send:hover{transform:scale(1.06)}
#shila-root .shila-send:active{transform:scale(.9)}
#shila-root .shila-send .shila-ico{width:20px;height:20px}
#shila-root .shila-disclaimer{
  display:none;
  margin-top:9px;
  text-align:center;
  font-family:var(--font-mono);
  font-weight:500;
  font-size:9.5px;
  line-height:1;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:var(--muted);
}

@media (prefers-reduced-motion:reduce){
  #shila-root *,#shila-root *::before,#shila-root *::after{
    animation:none !important;
    transition-duration:.01ms !important;
    transition-delay:0s !important;
  }
  #shila-root .shila-scroll{scroll-behavior:auto}
}

/* Mobile sheet only. Locks the store page while the panel is open. */
html.shila-scroll-lock,
html.shila-scroll-lock body{
  overflow:hidden !important;
  overscroll-behavior:none !important;
}
html.shila-scroll-lock body{
  position:fixed !important;
  top:var(--shila-lock-top,0px) !important;
  left:0 !important;
  right:0 !important;
  width:100% !important;
}

@media (max-width:479px){
  #shila-root{--gap:16px}
  /* Solid sheet behind the visual viewport so the store cannot show through
     while iOS animates the keyboard. Sits at the panel's bottom edge. */
  #shila-root[data-state="open"]::before{
    content:"";
    position:fixed;
    left:0;
    right:0;
    top:var(--shila-vv-bottom,100%);
    height:100vh;
    height:100lvh;
    background:#16130e;
    z-index:1;
    pointer-events:auto;
  }
  #shila-root .shila-panel{
    top:0;
    left:0;
    right:0;
    bottom:auto;
    width:100%;
    height:100vh;
    height:100dvh;
    max-height:none;
    border-radius:0 !important;
    border:0;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.08);
    transform-origin:calc(100% - 46px) calc(100% - 46px);
    background:
      radial-gradient(90% 40% at 0% 0%,rgba(232,203,138,.16),transparent 62%),
      #16130e;
    -webkit-backdrop-filter:none;
    backdrop-filter:none;
  }
  #shila-root .shila-head{padding-top:max(18px,env(safe-area-inset-top))}
  #shila-root .shila-foot{padding-bottom:max(14px,env(safe-area-inset-bottom))}
  #shila-root.shila-keyboard .shila-foot{padding-bottom:12px}
  #shila-root .shila-msg{max-width:88%}
  #shila-root .shila-pcard{flex-basis:168px}
  #shila-root #shila-input{font-size:16px}
}
@media (hover:none) and (pointer:coarse){
  #shila-root #shila-input{font-size:16px}
}
`;

function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatBotReplyHtml(text) {
    var raw = typeof text === "string" ? text : "";
    var linkText = "https://blacklotusshilajit.com/pages/contact-us";
    var aflinkText = "https://af.uppromote.com/black-lotus-shilajit-shop/register";
    var linkHtml = '<a href="' + linkText + '" target="_blank" rel="noopener noreferrer" class="shila-chat-link">' + linkText + "</a>";
    var aflinkHtml = '<a href="' + aflinkText + '" target="_blank" rel="noopener noreferrer" class="shila-chat-link">' + aflinkText + "</a>";
    return escapeHtml(raw).replace(linkText, linkHtml).replace(aflinkText, aflinkHtml);
}

function isSafeAddToCartUrl(addToCartUrl) {
    return typeof addToCartUrl === "string"
        && addToCartUrl.charAt(0) === "/"
        && addToCartUrl.charAt(1) !== "/"
        && addToCartUrl.indexOf("@") === -1
        && addToCartUrl.indexOf("\\") === -1;
}

function storeHref(pathOrUrl) {
    if (isSafeAddToCartUrl(pathOrUrl)) {
        return "https://blacklotusshilajit.com" + pathOrUrl;
    }
    if (typeof pathOrUrl !== "string") return "";
    try {
        var parsed = new URL(pathOrUrl);
        if (parsed.protocol !== "https:") return "";
        if (parsed.username || parsed.password) return "";
        if (parsed.hostname !== "blacklotusshilajit.com" && parsed.hostname !== "www.blacklotusshilajit.com") return "";
        return parsed.href;
    } catch (error) {
        return "";
    }
}

function isSafeImageUrl(url) {
    if (typeof url !== "string") return false;
    var trimmed = url.trim();
    if (!trimmed || /[\s<>"']/.test(trimmed)) return false;
    if (isSafeAddToCartUrl(trimmed)) return true;
    try {
        var parsed = new URL(trimmed);
        if (parsed.protocol !== "https:") return false;
        if (parsed.username || parsed.password) return false;
        return true;
    } catch (error) {
        return false;
    }
}

function readImageCandidate(value) {
    if (typeof value === "string") return value;
    if (value && typeof value === "object") {
        if (typeof value.src === "string") return value.src;
        if (typeof value.url === "string") return value.url;
    }
    return "";
}

function productImageUrl(product) {
    var keys = ["image", "imageUrl", "image_url", "imageSrc", "image_src", "img", "src", "featuredImage", "featured_image"];
    var i;
    for (i = 0; i < keys.length; i++) {
        var candidate = readImageCandidate(product[keys[i]]);
        if (!candidate || !isSafeImageUrl(candidate)) continue;
        var trimmed = candidate.trim();
        if (isSafeAddToCartUrl(trimmed)) return "https://blacklotusshilajit.com" + trimmed;
        return trimmed;
    }
    return "";
}

function productMeta(product) {
    var keys = ["meta", "size", "subtitle", "variantTitle"];
    var name = typeof product.name === "string" ? product.name.trim() : "";
    var i;
    for (i = 0; i < keys.length; i++) {
        var value = product[keys[i]];
        if (typeof value === "string" && value.trim() && value.trim() !== name) return value.trim();
    }
    if (typeof product.description === "string") {
        var description = product.description.trim();
        if (description && description !== name && description.length <= 80) return description;
    }
    return "";
}

function formatPrice(price) {
    if (typeof price === "number" && isFinite(price)) return "$" + price;
    if (typeof price === "string") {
        var trimmed = price.trim();
        if (!trimmed) return "";
        if (trimmed.charAt(0) === "$") return trimmed;
        return "$" + trimmed;
    }
    return "";
}

function asText(value) {
    if (typeof value === "string") return value;
    if (typeof value === "number" && isFinite(value)) return String(value);
    return "";
}

function redirectToCart(addToCartUrl) {
    if (!isSafeAddToCartUrl(addToCartUrl)) {
        console.warn("Blocked unsafe addToCartUrl:", addToCartUrl);
        return;
    }
    window.location.href = "https://blacklotusshilajit.com" + addToCartUrl;
}

function addToCart(addToCartUrl, productName) {
    console.log("addToCartUrl:", addToCartUrl);
    console.log("productName:", productName);

    var urlWithUtm = addToCartUrl;

    fetch(chatEndpointURL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            productName: productName,
            timestamp: new Date().toISOString()
        })
    }).then(function (response) {
        if (response.ok) {
            console.log("Click logged successfully");
        } else {
            console.error("Error logging click");
        }
        redirectToCart(urlWithUtm);
    }).catch(function (error) {
        console.error("Error logging click:", error);
        redirectToCart(urlWithUtm);
    });
}

function showLoadingDots() {
    var root = document.getElementById("shila-root");
    var typing = document.getElementById("shila-typing");
    if (root) root.classList.add("shila-is-typing");
    if (typing) typing.setAttribute("aria-hidden", "false");
    scrollToBottom();
}

function hideLoadingDots() {
    var root = document.getElementById("shila-root");
    var typing = document.getElementById("shila-typing");
    if (root) root.classList.remove("shila-is-typing");
    if (typing) typing.setAttribute("aria-hidden", "true");
}

async function handleStreamResponse(response) {
    showLoadingDots();
    var reader = response.body.getReader();
    var decoder = new TextDecoder("utf-8");
    var responseText = "";
    var accumulatedResponse = "";

    while (true) {
        try {
            var chunk = await reader.read();
            if (chunk.done) {
                hideLoadingDots();
                if (accumulatedResponse) {
                    try {
                        var jsonResponse = JSON.parse(accumulatedResponse);
                        handleJSONResponse(jsonResponse, true);
                    } catch (parseError) {
                        console.error("Error parsing accumulated JSON:", parseError);
                        showErrorBotMessage();
                    }
                }
                break;
            }
            responseText += decoder.decode(chunk.value, { stream: true });
            accumulatedResponse += responseText;
            responseText = "";
        } catch (error) {
            console.error("Error reading stream:", error);
            hideLoadingDots();
            showErrorBotMessage();
            break;
        }
    }
}

function showErrorBotMessage() {
    chatList.push({
        role: "bot",
        text: "Sorry, something went wrong. Please try again."
    });
    renderChats();
    scrollToBottom();
}

function handleJSONResponse(jsonResponse, isFinal) {
    if (!jsonResponse || typeof jsonResponse !== "object") {
        showErrorBotMessage();
        return;
    }
    var replyText = typeof jsonResponse.response === "string" ? jsonResponse.response : "";
    var products = Array.isArray(jsonResponse.products) ? jsonResponse.products : [];

    if (!isFinal) return;

    chatList.push({
        role: "bot",
        text: replyText,
        products: products
    });
    renderChats();
    scrollToBottom();
}

async function initiateStreamConnection(url, data) {
    try {
        showLoadingDots();
        var response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        console.log("Response status:", response.status);

        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        await handleStreamResponse(response);
    } catch (error) {
        console.error("Error initiating stream:", error);
        hideLoadingDots();
        showErrorBotMessage();
    }
}

var maxQueryLength = 2000;

function prepareQuery(text) {
    if (typeof text !== "string" || !text.trim()) return "";
    if (text.length > maxQueryLength) return text.slice(0, maxQueryLength);
    return text;
}

function submitChat(text) {
    var query = prepareQuery(text);
    if (!query) return;
    initiateStreamConnection(chatEndpointURL, { query: query });
}

function scrollToBottom() {
    var container = document.getElementById("shila-scroll");
    if (!container) return;
    var go = function () { container.scrollTop = container.scrollHeight; };
    go();
    requestAnimationFrame(go);
    setTimeout(go, 80);
    setTimeout(go, 420);
}

function svgIcon(name, extraClass) {
    var ns = "http://www.w3.org/2000/svg";
    var paths = {
        lotus: { sw: "1.5", d: [
            "M12 3c2.2 2.7 3 5.8 0 10.8C9 8.8 9.8 5.7 12 3Z",
            "M12 13.8C9.3 12.7 6.3 10.4 5.4 6.6c3.2.3 5.4 2.5 6.6 7.2Z",
            "M12 13.8c2.7-1.1 5.7-3.4 6.6-7.2-3.2.3-5.4 2.5-6.6 7.2Z",
            "M10.2 20C6.4 19.6 3.2 17.2 2 13.2c3.3-.2 6 1.1 7.9 3.6",
            "M13.8 20c3.8-.4 7-2.8 8.2-6.8-3.3-.2-6 1.1-7.9 3.6",
            "M10.2 20c1 .3 2.6.3 3.6 0"
        ]},
        close: { sw: "2", d: ["M6 6l12 12M18 6 6 18"] },
        send: { sw: "2.2", d: ["m5 12 7-7 7 7", "M12 19V5"] },
        cart: { sw: "2", d: ["M6 8h12l-1 12H7L6 8Z", "M9 8V6.5a3 3 0 0 1 6 0V8"] },
        check: { sw: "2.6", d: ["m5 12.5 4.5 4.5L19 7.5"] }
    };
    var spec = paths[name];
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    svg.classList.add("shila-ico");
    if (extraClass) svg.classList.add(extraClass);
    spec.d.forEach(function (d) {
        var path = document.createElementNS(ns, "path");
        path.setAttribute("d", d);
        path.setAttribute("stroke", "currentColor");
        path.setAttribute("stroke-width", spec.sw);
        path.setAttribute("stroke-linejoin", "round");
        path.setAttribute("stroke-linecap", "round");
        svg.appendChild(path);
    });
    return svg;
}

function lotusPlaceholder() {
    var ph = document.createElement("span");
    ph.className = "shila-ph";
    ph.setAttribute("aria-hidden", "true");
    ph.appendChild(svgIcon("lotus"));
    return ph;
}

function appendProductCard(parent, product) {
    if (!product || typeof product !== "object") return;

    var name = asText(product.name);
    var priceText = formatPrice(product.price);
    var meta = productMeta(product);
    var pageUrl = storeHref(product.productPageUrl);
    var imageUrl = productImageUrl(product);
    var addToCartUrl = product.addToCartUrl;
    if (!name && !priceText && !isSafeAddToCartUrl(addToCartUrl) && !pageUrl) return;

    var card = document.createElement("article");
    card.className = "shila-pcard";
    card.setAttribute("role", "listitem");

    var media = document.createElement(pageUrl ? "a" : "div");
    media.className = "shila-pcard-img";
    if (pageUrl) {
        media.href = pageUrl;
        if (name) media.setAttribute("aria-label", name);
    }
    if (imageUrl) {
        var img = document.createElement("img");
        img.alt = name || "";
        img.decoding = "async";
        img.referrerPolicy = "no-referrer";
        img.src = imageUrl;
        img.addEventListener("error", function () {
            img.replaceWith(lotusPlaceholder());
        });
        media.appendChild(img);
    } else {
        media.appendChild(lotusPlaceholder());
    }
    card.appendChild(media);

    var body = document.createElement("div");
    body.className = "shila-pcard-body";

    var nameEl = document.createElement(pageUrl ? "a" : "h3");
    nameEl.className = "shila-pname";
    if (pageUrl) {
        nameEl.href = pageUrl;
        var heading = document.createElement("span");
        heading.textContent = name;
        nameEl.appendChild(heading);
    } else {
        nameEl.textContent = name;
    }
    body.appendChild(nameEl);

    if (meta) {
        var metaEl = document.createElement("p");
        metaEl.className = "shila-pmeta";
        metaEl.textContent = meta;
        body.appendChild(metaEl);
    }

    if (priceText) {
        var priceEl = document.createElement("p");
        priceEl.className = "shila-pprice";
        var from = document.createElement("small");
        from.textContent = "from";
        priceEl.appendChild(from);
        priceEl.appendChild(document.createTextNode(priceText));
        body.appendChild(priceEl);
    }

    var addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "shila-atc";
    addButton.setAttribute("aria-label", name ? "Add " + name + " to cart" : "Add to cart");
    addButton.appendChild(svgIcon("cart", "shila-ico-cart"));
    addButton.appendChild(svgIcon("check", "shila-ico-check"));
    var label = document.createElement("span");
    label.className = "shila-atc-label";
    label.textContent = "Add to cart";
    addButton.appendChild(label);
    addButton.addEventListener("click", function () {
        if (isSafeAddToCartUrl(addToCartUrl)) {
            card.classList.add("shila-added");
            label.textContent = "Added";
            addButton.setAttribute("aria-label", name ? name + " added" : "Added");
        }
        addToCart(addToCartUrl, name);
    });
    body.appendChild(addButton);
    card.appendChild(body);
    parent.appendChild(card);
}

function renderChats() {
    var thread = document.getElementById("shila-thread");
    if (!thread) return;
    var startFresh = shilaPaintedCount;
    thread.replaceChildren();
    chatList.forEach(function (chat, index) {
        var fresh = index >= startFresh;
        if (chat.role === "bot") {
            var msg = document.createElement("div");
            msg.className = "shila-msg shila-msg-bot" + (fresh ? " shila-fresh" : "");
            if (fresh) msg.style.setProperty("--i", "0");
            msg.innerHTML = formatBotReplyHtml(chat.text);
            thread.appendChild(msg);
            if (Array.isArray(chat.products) && chat.products.length) {
                var row = document.createElement("div");
                row.className = "shila-cards" + (fresh ? " shila-fresh" : "");
                row.setAttribute("role", "list");
                if (fresh) row.style.setProperty("--i", "1");
                chat.products.forEach(function (product) {
                    appendProductCard(row, product);
                });
                if (row.childElementCount) thread.appendChild(row);
            }
        } else {
            var userMsg = document.createElement("div");
            userMsg.className = "shila-msg shila-msg-user" + (fresh ? " shila-fresh" : "");
            userMsg.textContent = typeof chat.text === "string" ? chat.text : "";
            thread.appendChild(userMsg);
        }
    });
    shilaPaintedCount = chatList.length;
    scrollToBottom();
}

function pushNewUserChat(chatText) {
    chatList.push({
        role: "user",
        text: chatText
    });
    renderChats();
    scrollToBottom();
}

function sendQuery(raw, clearInput) {
    var chatText = prepareQuery(raw);
    var input = document.getElementById("shila-input");
    if (!chatText) {
        if (clearInput && input) input.value = "";
        return;
    }
    pushNewUserChat(chatText);
    submitChat(chatText);
    if (clearInput && input) input.value = "";
    scrollToBottom();
}

var shilaScrollLockState = null;
var shilaViewportWatching = false;

function isMobileSheet() {
    return window.matchMedia("(max-width: 479px)").matches;
}

function skipAutoFocus() {
    if (isMobileSheet()) return true;
    return window.matchMedia("(hover: none) and (pointer: coarse)").matches;
}

function lockPageScroll() {
    if (shilaScrollLockState) return;
    var html = document.documentElement;
    var y = window.scrollY || window.pageYOffset || 0;
    var x = window.scrollX || window.pageXOffset || 0;
    shilaScrollLockState = { x: x, y: y };
    html.style.setProperty("--shila-lock-top", (-y) + "px");
    html.classList.add("shila-scroll-lock");
}

function unlockPageScroll() {
    if (!shilaScrollLockState) return;
    var saved = shilaScrollLockState;
    shilaScrollLockState = null;
    var html = document.documentElement;
    html.classList.remove("shila-scroll-lock");
    html.style.removeProperty("--shila-lock-top");
    window.scrollTo(saved.x, saved.y);
}

function clearPanelViewportFit() {
    var panel = document.getElementById("shila-panel");
    var root = document.getElementById("shila-root");
    if (panel) {
        panel.style.top = "";
        panel.style.right = "";
        panel.style.bottom = "";
        panel.style.left = "";
        panel.style.width = "";
        panel.style.height = "";
    }
    if (root) {
        root.classList.remove("shila-keyboard");
        root.style.removeProperty("--shila-vv-bottom");
    }
}

function fitPanelToVisualViewport() {
    var panel = document.getElementById("shila-panel");
    var root = document.getElementById("shila-root");
    if (!panel || !root || !isMobileSheet()) return;
    var vv = window.visualViewport;
    if (!vv) return;
    var top = Math.round(vv.offsetTop);
    var height = Math.round(vv.height);
    panel.style.left = "0px";
    panel.style.right = "0px";
    panel.style.bottom = "auto";
    panel.style.width = "100%";
    panel.style.top = top + "px";
    panel.style.height = height + "px";
    root.style.setProperty("--shila-vv-bottom", (top + height) + "px");
    var covered = window.innerHeight - height - top;
    root.classList.toggle("shila-keyboard", covered > 120);
}

function onViewportChange() {
    var root = document.getElementById("shila-root");
    if (!root || root.dataset.state !== "open" || !isMobileSheet()) return;
    fitPanelToVisualViewport();
    scrollToBottom();
}

function bindViewportWatch() {
    if (!shilaViewportWatching) {
        shilaViewportWatching = true;
        if (window.visualViewport) {
            window.visualViewport.addEventListener("resize", onViewportChange);
            window.visualViewport.addEventListener("scroll", onViewportChange);
        }
        window.addEventListener("resize", onViewportChange);
    }
    fitPanelToVisualViewport();
    scrollToBottom();
}

function unbindViewportWatch() {
    if (shilaViewportWatching) {
        shilaViewportWatching = false;
        var vv = window.visualViewport;
        if (vv && typeof vv.removeEventListener === "function") {
            vv.removeEventListener("resize", onViewportChange);
            vv.removeEventListener("scroll", onViewportChange);
        }
        window.removeEventListener("resize", onViewportChange);
    }
    clearPanelViewportFit();
}

function syncMobileSheet(open) {
    if (open && isMobileSheet()) {
        lockPageScroll();
        bindViewportWatch();
        return;
    }
    unbindViewportWatch();
    unlockPageScroll();
}

function touchMayScroll(target) {
    var node = target;
    while (node && node !== document.documentElement) {
        if (node.nodeType === 1) {
            if (node.tagName === "INPUT" || node.tagName === "TEXTAREA") return true;
            if (node.classList && (
                node.classList.contains("shila-scroll") ||
                node.classList.contains("shila-chips") ||
                node.classList.contains("shila-cards")
            )) return true;
        }
        node = node.parentNode;
    }
    return false;
}

function onLockedTouchMove(event) {
    if (!shilaScrollLockState) return;
    if (touchMayScroll(event.target)) return;
    event.preventDefault();
}

function setOpen(open, restoreFocus) {
    var root = document.getElementById("shila-root");
    var panel = document.getElementById("shila-panel");
    var launcher = document.getElementById("shila-launcher");
    var input = document.getElementById("shila-input");
    if (!root || !panel || !launcher) return;
    root.dataset.state = open ? "open" : "closed";
    launcher.setAttribute("aria-expanded", open ? "true" : "false");
    launcher.setAttribute("aria-label", open ? "Close chat" : "Open chat");
    launcher.tabIndex = open ? -1 : 0;
    launcher.setAttribute("aria-hidden", open ? "true" : "false");
    panel.setAttribute("aria-hidden", open ? "false" : "true");
    if ("inert" in panel) panel.inert = !open;
    if (open) {
        var thread = document.getElementById("shila-thread");
        if (thread && !thread.hasChildNodes()) renderChats();
        syncMobileSheet(true);
        if (input && !skipAutoFocus()) {
            input.focus({ preventScroll: true });
        } else if (document.activeElement && document.activeElement !== document.body) {
            document.activeElement.blur();
        }
    } else {
        if (input && document.activeElement === input) input.blur();
        syncMobileSheet(false);
        if (restoreFocus) launcher.focus({ preventScroll: true });
    }
}

function injectAssets() {
    if (!document.getElementById("shila-font-preconnect")) {
        var pre1 = document.createElement("link");
        pre1.id = "shila-font-preconnect";
        pre1.rel = "preconnect";
        pre1.href = "https://fonts.googleapis.com";
        document.head.appendChild(pre1);
        var pre2 = document.createElement("link");
        pre2.rel = "preconnect";
        pre2.href = "https://fonts.gstatic.com";
        pre2.crossOrigin = "anonymous";
        document.head.appendChild(pre2);
    }
    if (!document.getElementById("shila-fonts")) {
        var font = document.createElement("link");
        font.id = "shila-fonts";
        font.rel = "stylesheet";
        font.href = SHILA_FONT_HREF;
        document.head.appendChild(font);
    }
    if (!document.getElementById("shila-styles")) {
        var style = document.createElement("style");
        style.id = "shila-styles";
        style.textContent = SHILA_CSS;
        document.head.appendChild(style);
    }
}

function createChatWidget() {
    var root = document.createElement("div");
    root.id = "shila-root";
    root.className = "shila";
    root.dataset.theme = "obsidian";
    root.dataset.state = "closed";

    var glow = document.createElement("div");
    glow.className = "shila-glow";
    glow.setAttribute("aria-hidden", "true");
    root.appendChild(glow);

    var panel = document.createElement("section");
    panel.id = "shila-panel";
    panel.className = "shila-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Chat with Shila");
    panel.setAttribute("aria-hidden", "true");
    if ("inert" in panel) panel.inert = true;

    var head = document.createElement("header");
    head.className = "shila-head";
    var avatar = document.createElement("div");
    avatar.className = "shila-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.appendChild(svgIcon("lotus"));
    var titles = document.createElement("div");
    titles.className = "shila-titles";
    var title = document.createElement("h2");
    title.textContent = "Shila";
    var status = document.createElement("p");
    status.className = "shila-status";
    var dot = document.createElement("i");
    dot.className = "shila-dot";
    dot.setAttribute("aria-hidden", "true");
    status.appendChild(dot);
    status.appendChild(document.createTextNode("Online · Black Lotus"));
    titles.appendChild(title);
    titles.appendChild(status);
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "shila-close";
    closeBtn.setAttribute("aria-label", "Close chat");
    closeBtn.appendChild(svgIcon("close"));
    closeBtn.addEventListener("click", function () { setOpen(false, true); });
    head.appendChild(avatar);
    head.appendChild(titles);
    head.appendChild(closeBtn);
    panel.appendChild(head);

    var scroll = document.createElement("div");
    scroll.id = "shila-scroll";
    scroll.className = "shila-scroll";
    scroll.setAttribute("aria-live", "polite");
    var thread = document.createElement("div");
    thread.id = "shila-thread";
    thread.className = "shila-thread";
    scroll.appendChild(thread);
    var typing = document.createElement("div");
    typing.id = "shila-typing";
    typing.className = "shila-msg shila-msg-bot shila-typing";
    typing.setAttribute("aria-label", "Shila is typing");
    typing.setAttribute("aria-hidden", "true");
    var dotIndex;
    for (dotIndex = 0; dotIndex < 3; dotIndex++) typing.appendChild(document.createElement("i"));
    scroll.appendChild(typing);
    panel.appendChild(scroll);

    var foot = document.createElement("div");
    foot.className = "shila-foot";
    var chips = document.createElement("div");
    chips.className = "shila-chips";
    chips.setAttribute("role", "group");
    chips.setAttribute("aria-label", "Suggested questions");
    SHILA_CHIPS.forEach(function (text) {
        var chip = document.createElement("button");
        chip.type = "button";
        chip.className = "shila-chip";
        chip.textContent = text;
        chip.addEventListener("click", function () {
            pushNewUserChat(text);
            submitChat(text);
            scrollToBottom();
        });
        chips.appendChild(chip);
    });
    var form = document.createElement("form");
    form.className = "shila-form";
    form.autocomplete = "off";
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        var inputEl = document.getElementById("shila-input");
        sendQuery(inputEl ? inputEl.value : "", true);
    });
    var input = document.createElement("input");
    input.id = "shila-input";
    input.type = "text";
    input.placeholder = "Ask Shila anything…";
    input.setAttribute("aria-label", "Message");
    input.enterKeyHint = "send";
    input.addEventListener("focus", function () {
        if (!isMobileSheet()) return;
        onViewportChange();
    });
    var send = document.createElement("button");
    send.type = "submit";
    send.className = "shila-send";
    send.setAttribute("aria-label", "Send");
    send.appendChild(svgIcon("send"));
    form.appendChild(input);
    form.appendChild(send);
    var disclaimer = document.createElement("p");
    disclaimer.className = "shila-disclaimer";
    disclaimer.textContent = "AI guide · Not medical advice";
    foot.appendChild(chips);
    foot.appendChild(form);
    foot.appendChild(disclaimer);
    panel.appendChild(foot);
    root.appendChild(panel);

    var launcher = document.createElement("button");
    launcher.id = "shila-launcher";
    launcher.type = "button";
    launcher.className = "shila-launcher";
    launcher.setAttribute("aria-label", "Open chat");
    launcher.setAttribute("aria-expanded", "false");
    var ring = document.createElement("span");
    ring.className = "shila-ring";
    ring.setAttribute("aria-hidden", "true");
    var face = document.createElement("span");
    face.className = "shila-face";
    face.setAttribute("aria-hidden", "true");
    launcher.appendChild(ring);
    launcher.appendChild(face);
    launcher.appendChild(svgIcon("lotus", "shila-ico-lotus"));
    launcher.appendChild(svgIcon("close", "shila-ico-close"));
    var badge = document.createElement("span");
    badge.className = "shila-badge";
    badge.textContent = "1";
    launcher.appendChild(badge);
    launcher.addEventListener("click", function () {
        var current = document.getElementById("shila-root");
        setOpen(!current || current.dataset.state !== "open", true);
    });
    root.appendChild(launcher);

    document.body.appendChild(root);

    document.addEventListener("keydown", function (event) {
        if (event.key !== "Escape") return;
        var current = document.getElementById("shila-root");
        if (current && current.dataset.state === "open") setOpen(false, true);
    });

    document.addEventListener("touchmove", onLockedTouchMove, { passive: false });

    var sheetQuery = window.matchMedia("(max-width: 479px)");
    var onSheetChange = function () {
        var current = document.getElementById("shila-root");
        if (!current || current.dataset.state !== "open") return;
        syncMobileSheet(true);
    };
    if (sheetQuery.addEventListener) sheetQuery.addEventListener("change", onSheetChange);
    else if (sheetQuery.addListener) sheetQuery.addListener(onSheetChange);
}

function bootShila() {
    if (document.getElementById("shila-root")) return;
    injectAssets();
    createChatWidget();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootShila);
} else {
    bootShila();
}
