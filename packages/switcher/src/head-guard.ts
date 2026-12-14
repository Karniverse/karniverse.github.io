import { normalizeBase } from "@chameleon/content";

/**
 * Generates the compact, synchronous inline <script> injected into <head>
 * for root (currentFw = null) and each framework HTML document.
 */
export function buildHeadGuardScript(currentFw: string | null, basePath: string): string {
  const base = normalizeBase(basePath);
  const fwLiteral = currentFw ? JSON.stringify(currentFw) : "null";

  return `(function(){
  var BASE = ${JSON.stringify(base)};
  var FW = ${fwLiteral};
  var ORDER = ["sveltekit","nextjs","react","vue","astro","solid","angular","lit"];
  var KEY = "chameleon:state";
  var TOKEN = "chameleon:just_switched";
  window.__CHAMELEON__ = { fw: FW, base: BASE };

  function read(){
    try {
      var r = JSON.parse(localStorage.getItem(KEY) || "{}");
      return {
        mode: (r.mode==="rotate"||r.mode==="random"||r.mode==="pinned") ? r.mode : "rotate",
        lastAutoMode: r.lastAutoMode==="random" ? "random" : "rotate",
        current: ORDER.indexOf(r.current)!==-1 ? r.current : null,
        history: Array.isArray(r.history) ? r.history.slice(-4) : []
      };
    } catch(e){
      return { mode:"rotate", lastAutoMode:"rotate", current:null, history:[] };
    }
  }
  function save(s){
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){}
  }
  function nextFw(mode, exclude, history){
    if(mode==="random"){
      var tail = (history||[]).slice(-2);
      var pool = ORDER.filter(function(x){ return x!==exclude && tail.indexOf(x)===-1; });
      if(!pool.length) pool = ORDER.filter(function(x){ return x!==exclude; });
      return pool[Math.floor(Math.random()*pool.length)] || ORDER[0];
    }
    var idx = exclude ? ORDER.indexOf(exclude) : -1;
    return ORDER[(idx + 1) % ORDER.length];
  }
  function go(target){
    try { sessionStorage.setItem(TOKEN, target); } catch(e){}
    document.documentElement.style.visibility = "hidden";
    window.location.replace(BASE + target + "/");
  }

  var state = read();
  var params = new URLSearchParams(window.location.search);
  var qMode = params.get("mode");
  if(qMode==="rotate"||qMode==="random"||qMode==="pin"||qMode==="pinned"){
    state.mode = (qMode==="pin"||qMode==="pinned") ? "pinned" : qMode;
    if(qMode==="rotate"||qMode==="random") state.lastAutoMode = qMode;
    if(FW) state.current = FW;
    save(state);
  }

  if(!FW){
    var target = (state.mode==="pinned" && state.current)
      ? state.current
      : nextFw(state.mode==="pinned" ? state.lastAutoMode : state.mode, state.current, state.history);
    state.current = target;
    save(state);
    go(target);
    return;
  }

  var just = null;
  try { just = sessionStorage.getItem(TOKEN); } catch(e){}
  if(just === FW){
    try { sessionStorage.removeItem(TOKEN); } catch(e){}
    state.current = FW;
    save(state);
    return;
  }

  var navType = "navigate";
  try {
    var entries = performance.getEntriesByType("navigation");
    if(entries && entries[0] && entries[0].type) navType = entries[0].type;
    else if(performance.navigation && performance.navigation.type === 1) navType = "reload";
  } catch(e){}

  if(navType === "reload" && state.mode !== "pinned" && !params.has("stay")){
    var nxt = nextFw(state.mode, FW, state.history);
    if(nxt && nxt !== FW){
      state.history = (state.history || []).concat([FW]).slice(-4);
      state.current = nxt;
      save(state);
      go(nxt);
      return;
    }
  }

  state.current = FW;
  save(state);
})();`;
}
