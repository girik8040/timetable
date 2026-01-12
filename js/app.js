import { PERIODS, SCHEDULE, daysOrder, dayNames } from "./data.js";
import { $, pad, parseHM, nowMinutes, weekdayKey, escapeHTML, fmtCountdown } from "./utils.js";
import { animateDaySwitch, animatePeriodSwap } from "./animations.js";

let selectedDay = null;
let lastSignature = "";

/* ---------- UI setup ---------- */

export function buildDaySeg(){
  const seg = $("daySeg");
  seg.innerHTML = "";

  for (const k of daysOrder){
    const btn = document.createElement("button");
    btn.textContent = dayNames[k];
    btn.dataset.day = k;
    btn.onclick = () => setSelectedDay(k, true);
    seg.appendChild(btn);
  }
}

export function setSelectedDay(dayKey, animate){
  selectedDay = dayKey;

  for (const b of $("daySeg").querySelectorAll("button")){
    b.classList.toggle("active", b.dataset.day === dayKey);
  }

  if (animate) animateDaySwitch();
  render();
}

/* ---------- timetable logic ---------- */

function periodsForDay(dayKey){
  const day = SCHEDULE[dayKey] || {};

  return PERIODS.map((p) => {
    const fallback = { subject: (p.type === "break" ? p.label : "—"), room:"—", type:p.type };
    const info = day[p.key] || fallback;

    return {
      ...p,
      subject: info.subject ?? "—",
      room: info.room ?? "—",
      type: info.type ?? p.type
    };
  });
}

function findNowNext(dayKey, d = new Date()){
  const mins = nowMinutes(d);
  const items = periodsForDay(dayKey);

  let now = null;
  let next = null;

  for (let i = 0; i < items.length; i++){
    const it = items[i];
    const start = parseHM(it.start);
    const end = parseHM(it.end);

    if (mins >= start && mins < end){
      now = { ...it, startM:start, endM:end, index:i };
      next = items[i+1]
        ? { ...items[i+1], startM:parseHM(items[i+1].start), endM:parseHM(items[i+1].end), index:i+1 }
        : null;
      break;
    }

    if (mins < start && !next){
      next = { ...it, startM:start, endM:end, index:i };
    }
  }

  const last = items[items.length - 1];
  const lastEnd = parseHM(last.end);
  const beforeFirst = mins < parseHM(items[0].start);

  return {
    mins,
    items,
    now,
    next,
    status: beforeFirst
      ? "Before school"
      : (mins >= lastEnd ? "Done" : (now ? "In session" : "Between periods"))
  };
}

function renderList(items, nowIndex){
  const list = $("periodList");
  list.innerHTML = "";

  items.forEach((it, idx) => {
    const row = document.createElement("div");
    row.className = "row" + (idx === nowIndex ? " current" : "");

    row.innerHTML = `
      <div class="left">
        <div class="p">${it.label} • ${it.start}–${it.end}</div>
        <div class="s">${escapeHTML(it.subject)}</div>
        <div class="r">Room: ${escapeHTML(it.room)}</div>
      </div>
      <div class="right">${escapeHTML(it.key)}</div>
    `;

    list.appendChild(row);
  });
}

function signatureFor(dayKey, nowObj, nextObj){
  const n = nowObj ? `${nowObj.key}|${nowObj.subject}|${nowObj.room}` : "none";
  const x = nextObj ? `${nextObj.key}|${nextObj.subject}|${nextObj.room}` : "none";
  return `${dayKey}::${n}::${x}`;
}

/* ---------- render loop ---------- */

function updateClock(){
  const d = new Date();
  $("clockTime").textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  $("clockDate").textContent = d.toLocaleDateString(undefined, { weekday:"long", day:"2-digit", month:"short" });
}

export function render(){
  const d = new Date();
  updateClock();

  const dayKey = selectedDay || weekdayKey(d);
  const { items, now, next, status, mins } = findNowNext(dayKey, d);

  $("subtitle").textContent = `Selected: ${dayKey} • Status: ${status}`;
  $("listSub").textContent = `Showing ${dayKey} schedule`;
  $("statusPill").textContent = status;

  // Now card
  if (now){
    $("nowPill").textContent = `${now.key} • ${now.start}–${now.end}`;
    $("nowSubject").textContent = now.subject;
    $("nowRoom").textContent = `Room: ${now.room}`;
    $("nowTimeRange").textContent = `${now.label} • ${now.start}–${now.end}`;

    const msLeft = (now.endM - mins) * 60 * 1000 - d.getSeconds() * 1000;
    $("nowCountdown").textContent = `Ends in ${fmtCountdown(msLeft)}`;
  } else {
    $("nowPill").textContent = "—";
    $("nowSubject").textContent =
      (status === "Done") ? "No more classes today" :
      (status === "Before school") ? "Not started yet" :
      "No class right now";
    $("nowRoom").textContent = "Room: —";
    $("nowTimeRange").textContent = "—";
    $("nowCountdown").textContent = "—";
  }

  // Next card
  if (next){
    $("nextPill").textContent = `${next.key} • ${next.start}–${next.end}`;
    $("nextSubject").textContent = next.subject;
    $("nextRoom").textContent = `Room: ${next.room}`;

    const msTo = (next.startM - mins) * 60 * 1000 - d.getSeconds() * 1000;
    $("nextCountdown").textContent = (msTo > 0) ? `Starts in ${fmtCountdown(msTo)}` : "Starting now";
  } else {
    $("nextPill").textContent = "—";
    $("nextSubject").textContent = (status === "Done") ? "All done" : "—";
    $("nextRoom").textContent = "Room: —";
    $("nextCountdown").textContent = "—";
  }

  renderList(items, now ? now.index : -1);

  // animate if now/next changed
  const sig = signatureFor(dayKey, now, next);
  if (lastSignature && sig !== lastSignature){
    animatePeriodSwap();
  }
  lastSignature = sig;
}

export function startTick(){
  const tick = () => {
    render();
    setTimeout(tick, 1000);
  };
  tick();
}
