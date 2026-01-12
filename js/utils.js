export const $ = (id) => document.getElementById(id);

export function pad(n){
  return String(n).padStart(2, "0");
}

export function parseHM(hm){
  const [h, m] = hm.split(":").map(Number);
  return h * 60 + m;
}

export function nowMinutes(d = new Date()){
  return d.getHours() * 60 + d.getMinutes();
}

export function weekdayKey(d = new Date()){
  const idx = d.getDay(); // Sun=0
  const map = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  return map[idx];
}

export function escapeHTML(str){
  return String(str).replace(/[&<>"']/g, (s) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"
  }[s]));
}

export function fmtCountdown(ms){
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;

  if (mins >= 60){
    const h = Math.floor(mins / 60);
    const mm = mins % 60;
    return `${h}:${pad(mm)}:${pad(secs)}`;
  }
  return `${mins}:${pad(secs)}`;
}
