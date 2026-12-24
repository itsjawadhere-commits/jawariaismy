// The Christmas look runs through December, Pakistan time (fixed UTC+5), then
// switches itself off: on January 1 the usual site, fireworks included, returns.
// Adding ?preview=christmas to the URL shows it any day.
//
// This runs inline in <head>, before first paint, so the page never flashes the
// everyday colours first. Everything else (CSS and canvases) reads the
// data-season attribute it leaves on <html>.
export const SEASON_SCRIPT = `(function(){try{
var pkt=new Date(Date.now()+5*3600*1000);
var preview=new URLSearchParams(location.search).get('preview');
if(preview==='christmas'||(preview||'').indexOf('gift')===0||(!preview&&pkt.getUTCMonth()===11))document.documentElement.dataset.season='christmas';
}catch(e){}})();`;

export function isChristmasSeason(): boolean {
  return (
    typeof document !== 'undefined' && document.documentElement.dataset.season === 'christmas'
  );
}
