const anatomyMapMarkup = `
  <svg id="anatomicalTapeSvg" viewBox="0 0 260 212" class="w-full max-w-[260px] max-h-[155px] sm:max-h-[175px] lg:max-h-none h-auto select-none" aria-label="Interactive anatomical tape measurement map">
    <text x="62" y="11" text-anchor="middle" fill="#71717a" font-size="9" font-family="JetBrains Mono, monospace">ANTERIOR</text>
    <text x="198" y="11" text-anchor="middle" fill="#71717a" font-size="9" font-family="JetBrains Mono, monospace">POSTERIOR</text>

    <circle cx="62" cy="27" r="10" class="muscle-inactive" />
    <rect id="svg_neck_front" x="57" y="37" width="10" height="7" rx="2" class="muscle-inactive" />
    <path id="svg_delt_l" d="M38,46 C32,48 29,56 31,65 L39,64 L42,48 Z" class="muscle-inactive" />
    <path id="svg_delt_r" d="M86,46 C92,48 95,56 93,65 L85,64 L82,48 Z" class="muscle-inactive" />
    <path id="svg_chest_l" d="M43,46 L61,46 L61,64 C53,65 45,62 42,57 Z" class="muscle-inactive" />
    <path id="svg_chest_r" d="M81,46 L63,46 L63,64 C71,65 79,62 82,57 Z" class="muscle-inactive" />
    <rect id="svg_arm_l" x="30" y="67" width="8" height="20" rx="4" class="muscle-inactive" />
    <rect id="svg_arm_r" x="86" y="67" width="8" height="20" rx="4" class="muscle-inactive" />
    <path id="svg_forearm_l" d="M29,89 L37,89 L35,111 L28,111 Z" class="muscle-inactive" />
    <path id="svg_forearm_r" d="M87,89 L95,89 L96,111 L89,111 Z" class="muscle-inactive" />
    <rect id="svg_abs_top" x="49" y="67" width="26" height="11" rx="2" class="muscle-inactive" />
    <rect id="svg_abs_mid" x="50" y="80" width="24" height="10" rx="2" class="muscle-inactive" />
    <rect id="svg_abs_low" x="51" y="92" width="22" height="11" rx="2" class="muscle-inactive" />
    <path id="svg_thigh_l" d="M44,106 L60,106 L58,147 L46,147 Z" class="muscle-inactive" />
    <path id="svg_thigh_r" d="M64,106 L80,106 L78,147 L66,147 Z" class="muscle-inactive" />
    <path id="svg_calf_l" d="M46,152 L57,152 L55,191 L48,191 Z" class="muscle-inactive" />
    <path id="svg_calf_r" d="M67,152 L78,152 L76,191 L69,191 Z" class="muscle-inactive" />

    <circle cx="198" cy="27" r="10" class="muscle-inactive" />
    <rect id="svg_neck_back" x="193" y="37" width="10" height="7" rx="2" class="muscle-inactive" />
    <path d="M174,46 C168,48 165,56 167,65 L175,64 L178,48 Z" class="muscle-inactive" />
    <path d="M222,46 C228,48 231,56 229,65 L221,64 L218,48 Z" class="muscle-inactive" />
    <path id="svg_upper_back" d="M182,44 L214,44 L210,69 L186,69 Z" class="muscle-inactive" />
    <path d="M179,61 L187,70 L186,93 L179,83 Z" class="muscle-inactive" />
    <path d="M217,61 L209,70 L210,93 L217,83 Z" class="muscle-inactive" />
    <rect x="166" y="67" width="8" height="20" rx="4" class="muscle-inactive" />
    <rect x="222" y="67" width="8" height="20" rx="4" class="muscle-inactive" />
    <path d="M165,89 L173,89 L171,111 L164,111 Z" class="muscle-inactive" />
    <path d="M223,89 L231,89 L232,111 L225,111 Z" class="muscle-inactive" />
    <path id="svg_glutes_l" d="M180,95 L197,95 L197,115 C188,117 180,113 179,106 Z" class="muscle-inactive" />
    <path id="svg_glutes_r" d="M216,95 L199,95 L199,115 C208,117 216,113 217,106 Z" class="muscle-inactive" />
    <path d="M181,118 L196,118 L194,148 L183,148 Z" class="muscle-inactive" />
    <path d="M200,118 L215,118 L213,148 L202,148 Z" class="muscle-inactive" />
    <path d="M182,152 L194,152 L192,191 L185,191 Z" class="muscle-inactive" />
    <path d="M202,152 L214,152 L211,191 L204,191 Z" class="muscle-inactive" />

    <ellipse id="ring_neck" cx="62" cy="40.5" rx="9" ry="2.6" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('neck')" />
    <ellipse id="ring_shoulders" cx="62" cy="51" rx="34" ry="5" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('shoulders')" />
    <ellipse id="ring_chest" cx="62" cy="58" rx="22" ry="4" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('chest')" />
    <ellipse id="ring_waist" cx="62" cy="79" rx="15.5" ry="3.4" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('waist')" />
    <ellipse id="ring_navel" cx="62" cy="90" rx="16.5" ry="3.6" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('navel')" />
    <ellipse id="ring_hips" cx="198" cy="105" rx="21.5" ry="4.5" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('hips')" />
    <ellipse id="ring_arm_l" cx="34" cy="77" rx="6.5" ry="2.4" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('arm_relaxed')" />
    <ellipse id="ring_arm_r" cx="90" cy="77" rx="6.5" ry="2.4" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('arm_relaxed')" />
    <ellipse id="ring_forearm_l" cx="32.5" cy="96" rx="5.8" ry="2.2" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('forearm')" />
    <ellipse id="ring_forearm_r" cx="91.5" cy="96" rx="5.8" ry="2.2" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('forearm')" />
    <ellipse id="ring_thigh_l" cx="52" cy="125" rx="10" ry="3" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('thigh')" />
    <ellipse id="ring_thigh_r" cx="72" cy="125" rx="10" ry="3" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('thigh')" />
    <ellipse id="ring_calf_l" cx="51.5" cy="167" rx="7.5" ry="2.5" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('calf')" />
    <ellipse id="ring_calf_r" cx="72.5" cy="167" rx="7.5" ry="2.5" class="tape-ring cursor-pointer" onclick="focusFirstInputForZone('calf')" />
  </svg>
`;

const anatomyMapMount = document.getElementById("anatomicalTapeMount");
if (!anatomyMapMount) {
  throw new Error("Anatomical tape map mount is missing.");
}
anatomyMapMount.innerHTML = anatomyMapMarkup;

const ANATOMY_ZONES = {
  core_vitals: {
    title: "Core Vitals & Fasted Bodyweight",
    cue: "Weigh yourself naked or in light shorts immediately after waking and using the restroom, before water or food. Height is measured barefoot against a flat wall.",
    rings: ["ring_waist", "ring_chest"],
    muscles: ["svg_abs_top", "svg_abs_mid", "svg_abs_low"],
    readout: (m, u) => m.weight ? `${m.weight} ${u.wt} • Goal ${m.targetWeight || '--'} ${u.wt}` : "--"
  },
  neck: {
    title: "Neck Circumference",
    cue: "Look straight ahead with shoulders relaxed down. Wrap the tape horizontally just below the larynx without tightening.",
    rings: ["ring_neck"],
    muscles: ["svg_neck_front", "svg_neck_back"],
    readout: (m, u) => m.neck ? `${m.neck} ${u.len}` : "--"
  },
  shoulders: {
    title: "Shoulders (Widest Deltoid Wrap)",
    cue: "Stand tall with arms hanging naturally at your sides. Wrap the tape around the widest perimeter of both lateral deltoids.",
    rings: ["ring_shoulders"],
    muscles: ["svg_delt_l", "svg_delt_r", "svg_upper_back"],
    readout: (m, u) => m.shoulders ? `${m.shoulders} ${u.len}` : "--"
  },
  chest: {
    title: "Chest Circumference",
    cue: "Place the tape horizontally across the nipple line and under the armpits. Take the reading at the end of a normal, relaxed exhale.",
    rings: ["ring_chest"],
    muscles: ["svg_chest_l", "svg_chest_r"],
    readout: (m, u) => m.chest ? `${m.chest} ${u.len}` : "--"
  },
  waist: {
    title: "Natural Waist (Narrowest Point)",
    cue: "Locate the narrowest indentation of your torso, typically 1–2 inches above the navel and below the ribcage. Keep stomach relaxed.",
    rings: ["ring_waist"],
    muscles: ["svg_abs_top", "svg_abs_mid"],
    readout: (m, u) => m.waist ? `${m.waist} ${u.len}` : "--"
  },
  navel: {
    title: "Navel / Abdomen Circumference",
    cue: "Wrap the tape directly across the center of your belly button, keeping it level with the floor across your lower back.",
    rings: ["ring_navel"],
    muscles: ["svg_abs_mid", "svg_abs_low"],
    readout: (m, u) => m.navel ? `${m.navel} ${u.len}` : "--"
  },
  hips: {
    title: "Hips / Glutes Circumference",
    cue: "Stand with feet together and wrap the tape around the widest horizontal projection of your glutes and hip bones.",
    rings: ["ring_hips"],
    muscles: ["svg_glutes_l", "svg_glutes_r"],
    readout: (m, u) => m.hips ? `${m.hips} ${u.len}` : "--"
  },
  arm_relaxed: {
    title: "Upper Arm Relaxed (Left & Right)",
    cue: "Let the arm hang completely loose at your side. Wrap the tape horizontally around the midpoint between shoulder tip and elbow.",
    rings: ["ring_arm_l", "ring_arm_r"],
    muscles: ["svg_arm_l", "svg_arm_r"],
    readout: (m, u) => (m.armRelaxedL || m.armRelaxedR) ? `L ${m.armRelaxedL || '--'} / R ${m.armRelaxedR || '--'} ${u.len}` : "--"
  },
  arm_flexed: {
    title: "Upper Arm Flexed Peak (Left & Right)",
    cue: "Raise upper arm parallel to the floor, bend elbow to 90°, flex the bicep hard, and measure around the highest peak.",
    rings: ["ring_arm_l", "ring_arm_r"],
    muscles: ["svg_arm_l", "svg_arm_r"],
    readout: (m, u) => (m.armFlexedL || m.armFlexedR) ? `L ${m.armFlexedL || '--'} / R ${m.armFlexedR || '--'} ${u.len}` : "--"
  },
  forearm: {
    title: "Forearm Circumference (Left & Right)",
    cue: "With arm extended and hand relaxed, measure around the widest muscular belly of the upper forearm just below the elbow crease.",
    rings: ["ring_forearm_l", "ring_forearm_r"],
    muscles: ["svg_forearm_l", "svg_forearm_r"],
    readout: (m, u) => (m.forearmL || m.forearmR) ? `L ${m.forearmL || '--'} / R ${m.forearmR || '--'} ${u.len}` : "--"
  },
  thigh: {
    title: "Mid-Thigh Circumference (Left & Right)",
    cue: "Stand with weight evenly balanced on both feet. Wrap the tape horizontally halfway between hip crease and top of kneecap.",
    rings: ["ring_thigh_l", "ring_thigh_r"],
    muscles: ["svg_thigh_l", "svg_thigh_r"],
    readout: (m, u) => (m.thighL || m.thighR) ? `L ${m.thighL || '--'} / R ${m.thighR || '--'} ${u.len}` : "--"
  },
  calf: {
    title: "Calf Circumference (Left & Right)",
    cue: "Stand flat-footed with weight balanced. Slide the tape to capture the widest gastrocnemius circumference.",
    rings: ["ring_calf_l", "ring_calf_r"],
    muscles: ["svg_calf_l", "svg_calf_r"],
    readout: (m, u) => (m.calfL || m.calfR) ? `L ${m.calfL || '--'} / R ${m.calfR || '--'} ${u.len}` : "--"
  }
};

const GUIDE_SECTION_BY_ZONE = {
  core_vitals: "core_vitals",
  neck: "neck",
  shoulders: "neck",
  chest: "neck",
  waist: "waist",
  navel: "waist",
  hips: "waist",
  arm_relaxed: "arm_relaxed",
  arm_flexed: "arm_relaxed",
  forearm: "arm_relaxed",
  thigh: "thigh",
  calf: "thigh"
};

const DEFAULT_ZONE_BY_GUIDE_SECTION = {
  core_vitals: "core_vitals",
  neck: "neck",
  waist: "waist",
  arm_relaxed: "arm_relaxed",
  thigh: "thigh"
};

function getGateLockIconMarkup(unlocked) {
  const path = unlocked
    ? "M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z"
    : "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z";
  return `<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="${path}"/></svg>`;
}

function placeAnatomyGuide() {
  const guide = document.getElementById("alwaysVisibleTapeGuide");
  const dock = document.querySelector(".mobile-tape-dock");
  if (!guide || !dock) return;

  if (window.matchMedia("(min-width: 1024px)").matches) {
    if (guide.parentElement !== dock) {
      dock.insertBefore(guide, dock.firstChild);
    }
    return;
  }

  const sectionKey = GUIDE_SECTION_BY_ZONE[state.activeZone] || "core_vitals";
  const slot = document.querySelector(`[data-guide-slot="${sectionKey}"]`);
  if (slot && guide.parentElement !== slot) {
    slot.appendChild(guide);
  }
}

function initializeMobileGuidePlacement() {
  const sections = document.querySelectorAll("[data-guide-section]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (window.matchMedia("(min-width: 1024px)").matches) return;

      const visibleSections = entries
        .filter(entry => entry.isIntersecting)
        .sort((a, b) => Math.abs(a.boundingClientRect.top - 130) - Math.abs(b.boundingClientRect.top - 130));
      if (!visibleSections.length) return;

      const sectionKey = visibleSections[0].target.getAttribute("data-guide-section");
      if (GUIDE_SECTION_BY_ZONE[state.activeZone] !== sectionKey) {
        setActiveAnatomyZone(DEFAULT_ZONE_BY_GUIDE_SECTION[sectionKey]);
      } else {
        placeAnatomyGuide();
      }
    }, { rootMargin: "-120px 0px -65% 0px" });

    sections.forEach(section => observer.observe(section));
  }

  window.addEventListener("resize", placeAnatomyGuide);
  placeAnatomyGuide();
}

function setActiveAnatomyZone(zoneKey) {
  if (!ANATOMY_ZONES[zoneKey]) return;
  state.activeZone = zoneKey;
  renderAnatomyGuide();
  placeAnatomyGuide();
}

function focusFirstInputForZone(zoneKey) {
  setActiveAnatomyZone(zoneKey);
  const targetInput = document.querySelector(`[data-zone="${zoneKey}"]`);
  if (targetInput) {
    targetInput.focus();
    targetInput.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function renderAnatomyGuide() {
  const zone = ANATOMY_ZONES[state.activeZone] || ANATOMY_ZONES.core_vitals;
  const units = getUnitLabels();

  document.getElementById("guideZoneTitle").textContent = zone.title;
  document.getElementById("guideCueText").textContent = zone.cue;
  document.getElementById("guideLiveReading").textContent = zone.readout(state.metrics, units);

  const mobileSelect = document.getElementById("mobileZoneSelect");
  if (mobileSelect && mobileSelect.value !== state.activeZone) {
    mobileSelect.value = state.activeZone;
  }

  document.querySelectorAll("#desktopZonePills .zone-pill").forEach(btn => {
    const isCurrent = btn.getAttribute("data-pill") === state.activeZone;
    btn.className = isCurrent
      ? "zone-pill px-2 py-1 rounded-lg text-[11px] font-mono bg-rose-500/20 border border-rose-500 text-rose-200 font-bold transition"
      : "zone-pill px-2 py-1 rounded-lg text-[11px] font-mono bg-panel border border-zinc-800 text-zinc-300 hover:border-rose-500/50 transition";
  });

  document.querySelectorAll("#anatomicalTapeSvg .tape-ring").forEach(el => {
    el.classList.remove("tape-ring-active", "tape-ring-secondary");
  });
  document.querySelectorAll("#anatomicalTapeSvg [id^='svg_']").forEach(el => {
    el.classList.remove("muscle-focus-glow");
    el.classList.add("muscle-inactive");
  });

  zone.rings.forEach(ringId => {
    const el = document.getElementById(ringId);
    if (el) el.classList.add("tape-ring-active");
  });

  zone.muscles.forEach(muscleId => {
    const el = document.getElementById(muscleId);
    if (el) {
      el.classList.remove("muscle-inactive");
      el.classList.add("muscle-focus-glow");
    }
  });
}
