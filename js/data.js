/* ============================
   1) EDIT YOUR TIMETABLE HERE
   ============================ */

/**
 * PERIODS: define the time windows for each block.
 * Add "type:'break'" for breaks/lunch (UI shows it, but "Now" logic still works).
 *
 * Format: { key:"P1", label:"Period 1", start:"08:00", end:"08:50" }
 */
export const PERIODS = [
  { key:"P1",  label:"Period 1", start:"08:00", end:"08:50" },
  { key:"P2",  label:"Period 2", start:"08:50", end:"09:40" },
  { key:"BR1", label:"Break",    start:"09:40", end:"09:50", type:"break" },
  { key:"P3",  label:"Period 3", start:"09:50", end:"10:40" },
  { key:"P4",  label:"Period 4", start:"10:40", end:"11:30" },
  { key:"LN",  label:"Lunch",    start:"11:30", end:"12:20", type:"break" },
  { key:"P5",  label:"Period 5", start:"12:20", end:"13:10" },
  { key:"P6",  label:"Period 6", start:"13:10", end:"14:00" },
  { key:"P7",  label:"Period 7", start:"14:00", end:"14:50" },
  { key:"P8",  label:"Period 8", start:"14:50", end:"15:40" }
];

/**
 * SCHEDULE: per weekday, map each PERIOD key to the subject + room.
 * You can also put breaks/lunch here so the list shows them nicely.
 *
 * Weekday keys: Mon Tue Wed Thu Fri Sat Sun
 *
 * NOTE (your inputs):
 * - Section: 1D
 * - Subjects are from course-codes in the SRM timetable image.
 * - Rooms/labs are from the classroom/lab arrangement image for 1D.
 */
export const SCHEDULE = {
  Mon: {
    P1:{ subject:"Advanced Calculus and Complex Analysis", room:"802" }, // 21MAB102T
    P2:{ subject:"Chemistry", room:"802" }, // 21CYB101J
    BR1:{ subject:"Break", room:"—", type:"break" },
    P3:{ subject:"Biology", room:"802" }, // 21BTB103T
    P4:{ subject:"Communicative English", room:"802" }, // 21LEH101T
    LN:{ subject:"Lunch", room:"Cafeteria", type:"break" },
    P5:{ subject:"Programming for Problem Solving", room:"802" }, // 21CSS101J
    P6:{ subject:"Environmental Science", room:"802" }, // 21CYM101T
    P7:{ subject:"Programming for Problem Solving", room:"802" }, // 21CSS101J
    P8:{ subject:"Chemistry", room:"802" } // 21CYB101J
  },

  Tue: {
    P1:{ subject:"Free", room:"—", type:"free" },
    P2:{ subject:"Engineering Graphics and Design (Lab)", room:"EG LAB" }, // 21MES102L
    BR1:{ subject:"Break", room:"—", type:"break" },
    P3:{ subject:"Engineering Graphics and Design (Lab)", room:"EG LAB" }, // 21MES102L
    P4:{ subject:"Advanced Calculus and Complex Analysis", room:"804" }, // 21MAB102T
    LN:{ subject:"Lunch", room:"Cafeteria", type:"break" },
    P5:{ subject:"Free", room:"—", type:"free" },
    P6:{ subject:"Free", room:"—", type:"free" },
    P7:{ subject:"Free", room:"—", type:"free" },
    P8:{ subject:"Free", room:"—", type:"free" }
  },

  Wed: {
    P1:{ subject:"Electronic System and PCB Design", room:"803" }, // 21ECC101J
    P2:{ subject:"Electronic System and PCB Design", room:"803" }, // 21ECC101J
    BR1:{ subject:"Break", room:"—", type:"break" },
    P3:{ subject:"Advanced Calculus and Complex Analysis", room:"805" }, // 21MAB102T
    P4:{ subject:"Library", room:"Library" }, // LIB
    LN:{ subject:"Lunch", room:"Cafeteria", type:"break" },
    P5:{ subject:"Free", room:"—", type:"free" }, // blank/red in sheet
    P6:{ subject:"Chemistry", room:"805" }, // 21CYB101J
    P7:{ subject:"Communicative English", room:"805" }, // 21LEH101T
    P8:{ subject:"Free", room:"—", type:"free" }
  },

  Thu: {
    P1:{ subject:"Chemistry", room:"Chemistry LAB" }, // 21CYB101J
    P2:{ subject:"Chemistry", room:"Chemistry LAB" }, // 21CYB101J
    BR1:{ subject:"Break", room:"—", type:"break" },
    P3:{ subject:"General Aptitude", room:"805" }, // 21PDM102L
    P4:{ subject:"General Aptitude", room:"805" }, // 21PDM102L
    LN:{ subject:"Lunch", room:"Cafeteria", type:"break" },
    P5:{ subject:"Advanced Calculus and Complex Analysis", room:"805" }, // 21MAB102T
    P6:{ subject:"Programming for Problem Solving", room:"805" }, // 21CSS101J
    P7:{ subject:"Communicative English", room:"805" }, // 21LEH101T
    P8:{ subject:"Free", room:"—", type:"free" }
  },

  Fri: {
    P1:{ subject:"Electronic System and PCB Design", room:"805" }, // 21ECC101J
    P2:{ subject:"Electronic System and PCB Design", room:"805" }, // 21ECC101J
    BR1:{ subject:"Break", room:"—", type:"break" },
    P3:{ subject:"Programming for Problem Solving (Lab)", room:"PPS LAB" }, // 21CSS101J (lab block)
    P4:{ subject:"Programming for Problem Solving (Lab)", room:"PPS LAB" }, // 21CSS101J (lab block)
    LN:{ subject:"Lunch", room:"Cafeteria", type:"break" },
    P5:{ subject:"Biology", room:"805" }, // 21BTB103T
    P6:{ subject:"Chemistry", room:"805" }, // 21CYB101J
    P7:{ subject:"Constitution of India", room:"805" }, // 21LEM101T
    P8:{ subject:"Free", room:"—", type:"free" }
  },

  Sat: { /* optional */ },
  Sun: { /* optional */ }
};

export const daysOrder = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
export const dayNames  = { Mon:"Mon", Tue:"Tue", Wed:"Wed", Thu:"Thu", Fri:"Fri", Sat:"Sat", Sun:"Sun" };
