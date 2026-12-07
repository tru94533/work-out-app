    // =========================================================================
    // CUSTOM SVG GENERATORS: Anatomical Muscle Highlights & Movement Phases
    // =========================================================================

    function renderAnatomicalSVG(primaryList, secondaryList) {
      const getClass = (muscleKey) => {
        if (primaryList.includes(muscleKey)) return "muscle-primary";
        if (secondaryList.includes(muscleKey)) return "muscle-secondary";
        return "muscle-inactive";
      };

      return `
        <div class="muscle-map-card">
          <div class="muscle-map-header">
            <span>Front / Posterior Map</span>
            <span class="muscle-map-legend">
              <span class="muscle-map-legend-item" data-kind="primary"><span class="muscle-map-dot" data-kind="primary"></span>Primary</span>
              <span class="muscle-map-legend-item" data-kind="secondary"><span class="muscle-map-dot" data-kind="secondary"></span>Secondary</span>
            </span>
          </div>

          <svg viewBox="0 0 260 215" class="muscle-map-svg" aria-label="Anatomical muscle highlight diagram">
            <!-- Labels -->
            <text x="62" y="12" text-anchor="middle" fill="#71717a" font-size="9" font-family="JetBrains Mono, monospace">ANTERIOR</text>
            <text x="198" y="12" text-anchor="middle" fill="#71717a" font-size="9" font-family="JetBrains Mono, monospace">POSTERIOR</text>

            <!-- ================= ANTERIOR SILHOUETTE (LEFT) ================= -->
            <!-- Head & Neck -->
            <circle cx="62" cy="28" r="10" fill="#27273a" />
            <rect x="57" y="38" width="10" height="7" rx="2" fill="#27273a" />

            <!-- Deltoids (Anterior/Medial) -->
            <path d="M38,47 C32,49 29,57 31,66 L39,65 L42,49 Z" class="${getClass('delts')}" />
            <path d="M86,47 C92,49 95,57 93,66 L85,65 L82,49 Z" class="${getClass('delts')}" />

            <!-- Chest (Pectorals) -->
            <path d="M43,47 L61,47 L61,65 C53,66 45,63 42,58 Z" class="${getClass('chest')}" />
            <path d="M81,47 L63,47 L63,65 C71,66 79,63 82,58 Z" class="${getClass('chest')}" />

            <!-- Biceps -->
            <rect x="30" y="68" width="8" height="20" rx="4" class="${getClass('biceps')}" />
            <rect x="86" y="68" width="8" height="20" rx="4" class="${getClass('biceps')}" />

            <!-- Forearms -->
            <path d="M29,90 L37,90 L35,112 L28,112 Z" class="${getClass('forearms')}" />
            <path d="M87,90 L95,90 L96,112 L89,112 Z" class="${getClass('forearms')}" />

            <!-- Abs / Core -->
            <rect x="49" y="68" width="11" height="10" rx="2" class="${getClass('abs')}" />
            <rect x="64" y="68" width="11" height="10" rx="2" class="${getClass('abs')}" />
            <rect x="50" y="80" width="10" height="10" rx="2" class="${getClass('abs')}" />
            <rect x="64" y="80" width="10" height="10" rx="2" class="${getClass('abs')}" />
            <rect x="51" y="92" width="9" height="11" rx="2" class="${getClass('abs')}" />
            <rect x="64" y="92" width="9" height="11" rx="2" class="${getClass('abs')}" />

            <!-- Quads -->
            <path d="M44,107 L60,107 L58,148 L46,148 Z" class="${getClass('quads')}" />
            <path d="M64,107 L80,107 L78,148 L66,148 Z" class="${getClass('quads')}" />

            <!-- Adductors (Inner Thighs) -->
            <path d="M57,108 L61,108 L60,140 L56,140 Z" class="${getClass('adductors')}" />
            <path d="M63,108 L67,108 L68,140 L64,140 Z" class="${getClass('adductors')}" />

            <!-- Calves (Front/Tibialis view) -->
            <path d="M46,153 L57,153 L55,192 L48,192 Z" class="${getClass('calves')}" />
            <path d="M67,153 L78,153 L76,192 L69,192 Z" class="${getClass('calves')}" />

            <!-- ================= POSTERIOR SILHOUETTE (RIGHT) ================= -->
            <!-- Head & Neck -->
            <circle cx="198" cy="28" r="10" fill="#27273a" />
            <rect x="193" y="38" width="10" height="7" rx="2" fill="#27273a" />

            <!-- Posterior Delts -->
            <path d="M174,47 C168,49 165,57 167,66 L175,65 L178,49 Z" class="${getClass('delts')}" />
            <path d="M222,47 C228,49 231,57 229,66 L221,65 L218,49 Z" class="${getClass('delts')}" />

            <!-- Upper Back / Traps / Rhomboids -->
            <path d="M182,45 L214,45 L210,70 L186,70 Z" class="${getClass('upperBack')}" />

            <!-- Lats -->
            <path d="M179,62 L187,71 L186,94 L179,84 Z" class="${getClass('lats')}" />
            <path d="M217,62 L209,71 L210,94 L217,84 Z" class="${getClass('lats')}" />

            <!-- Triceps -->
            <rect x="166" y="68" width="8" height="20" rx="4" class="${getClass('triceps')}" />
            <rect x="222" y="68" width="8" height="20" rx="4" class="${getClass('triceps')}" />

            <!-- Posterior Forearms -->
            <path d="M165,90 L173,90 L171,112 L164,112 Z" class="${getClass('forearms')}" />
            <path d="M223,90 L231,90 L232,112 L225,112 Z" class="${getClass('forearms')}" />

            <!-- Glutes -->
            <path d="M180,96 L197,96 L197,116 C188,118 180,114 179,107 Z" class="${getClass('glutes')}" />
            <path d="M216,96 L199,96 L199,116 C208,118 216,114 217,107 Z" class="${getClass('glutes')}" />

            <!-- Hamstrings -->
            <path d="M181,119 L196,119 L194,149 L183,149 Z" class="${getClass('hamstrings')}" />
            <path d="M200,119 L215,119 L213,149 L202,149 Z" class="${getClass('hamstrings')}" />

            <!-- Posterior Adductors -->
            <path d="M193,119 L197,119 L196,144 L192,144 Z" class="${getClass('adductors')}" />
            <path d="M199,119 L203,119 L204,144 L200,144 Z" class="${getClass('adductors')}" />

            <!-- Calves (Gastrocnemius) -->
            <path d="M182,153 L194,153 L192,192 L185,192 Z" class="${getClass('calves')}" />
            <path d="M202,153 L214,153 L211,192 L204,192 Z" class="${getClass('calves')}" />
          </svg>
        </div>
      `;
    }

    function renderExerciseDiagramSVG(type) {
      // Detailed 3D-shaded anatomical muscle-fiber illustration engine matching
      // striated silver-grey musculature, dark compression shorts, 3D black iron
      // dumbbells, and glowing crimson/terracotta primary + warm amber secondary muscles.

      const uid = `${type}_${Math.random().toString(36).slice(2, 7)}`;

      const ptOnRay = (x, y, angleDeg, dist) => {
        const rad = (angleDeg * Math.PI) / 180;
        return {
          x: x + Math.cos(rad) * dist,
          y: y + Math.sin(rad) * dist
        };
      };

      const renderSharedDefs = () => `
        <defs>
          <!-- Neutral Silver-Grey Striated Muscle Shading -->
          <linearGradient id="mNeutral_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f4f4f5" />
            <stop offset="38%" stop-color="#cbd5e1" />
            <stop offset="75%" stop-color="#71717a" />
            <stop offset="100%" stop-color="#3f3f46" />
          </linearGradient>
          <radialGradient id="mNeutralRad_${uid}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="45%" stop-color="#d4d4d8" />
            <stop offset="82%" stop-color="#71717a" />
            <stop offset="100%" stop-color="#27272a" />
          </radialGradient>

          <!-- Primary Active Muscle: Glowing Crimson / Terracotta -->
          <linearGradient id="mPrimary_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fdba74" />
            <stop offset="32%" stop-color="#ef4444" />
            <stop offset="72%" stop-color="#b91c1c" />
            <stop offset="100%" stop-color="#7f1d1d" />
          </linearGradient>
          <radialGradient id="mPrimaryRad_${uid}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#fed7aa" />
            <stop offset="40%" stop-color="#f97316" />
            <stop offset="75%" stop-color="#dc2626" />
            <stop offset="100%" stop-color="#7f1d1d" />
          </radialGradient>

          <!-- Secondary Active Muscle: Warm Amber / Coral -->
          <linearGradient id="mSecondary_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef08a" />
            <stop offset="35%" stop-color="#fb923c" />
            <stop offset="75%" stop-color="#ea580c" />
            <stop offset="100%" stop-color="#9a3412" />
          </linearGradient>
          <radialGradient id="mSecondaryRad_${uid}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#fef3c7" />
            <stop offset="45%" stop-color="#fb923c" />
            <stop offset="80%" stop-color="#c2410c" />
            <stop offset="100%" stop-color="#7c2d12" />
          </radialGradient>

          <!-- Dark Athletic Compression Shorts -->
          <linearGradient id="shortsGrad_${uid}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#3f3f46" />
            <stop offset="45%" stop-color="#18181b" />
            <stop offset="100%" stop-color="#09090b" />
          </linearGradient>

          <!-- 3D Black Iron Dumbbell Plate Gradient -->
          <radialGradient id="dbPlate_${uid}" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#71717a" />
            <stop offset="35%" stop-color="#27272a" />
            <stop offset="80%" stop-color="#111113" />
            <stop offset="100%" stop-color="#000000" />
          </radialGradient>
          <linearGradient id="dbHandle_${uid}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#e4e4e7" />
            <stop offset="50%" stop-color="#71717a" />
            <stop offset="100%" stop-color="#27272a" />
          </linearGradient>

          <!-- Subtle Glow Filter for Active Target Muscles -->
          <filter id="muscleGlow_${uid}" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      `;

      const fillFor = (zone, primary, secondary, radial = false) => {
        if (primary === zone || (Array.isArray(primary) && primary.includes(zone))) {
          return radial ? `url(#mPrimaryRad_${uid})` : `url(#mPrimary_${uid})`;
        }
        if (secondary === zone || (Array.isArray(secondary) && secondary.includes(zone))) {
          return radial ? `url(#mSecondaryRad_${uid})` : `url(#mSecondary_${uid})`;
        }
        return radial ? `url(#mNeutralRad_${uid})` : `url(#mNeutral_${uid})`;
      };

      const isHighlighted = (zone, primary, secondary) => {
        const p = Array.isArray(primary) ? primary.includes(zone) : primary === zone;
        const s = Array.isArray(secondary) ? secondary.includes(zone) : secondary === zone;
        return p || s;
      };

      // Sculpted organic muscle belly between two joint points with fiber striations
      const renderSculptedLimb = (x1, y1, x2, y2, rStart, rMid, rEnd, fillUrl, glow = false) => {
        const dx = x2 - x1;
        const dy = y2 - y1;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;

        const mx = (x1 + x2) * 0.5;
        const my = (y1 + y2) * 0.5;

        const p1L = { x: x1 + nx * rStart, y: y1 + ny * rStart };
        const p1R = { x: x1 - nx * rStart, y: y1 - ny * rStart };
        const pML = { x: mx + nx * rMid, y: my + ny * rMid };
        const pMR = { x: mx - nx * rMid, y: my - ny * rMid };
        const p2L = { x: x2 + nx * rEnd, y: y2 + ny * rEnd };
        const p2R = { x: x2 - nx * rEnd, y: y2 - ny * rEnd };

        // Striation lines running longitudinally along muscle belly
        const s1a = { x: x1 + nx * (rStart * 0.42), y: y1 + ny * (rStart * 0.42) };
        const s1m = { x: mx + nx * (rMid * 0.48), y: my + ny * (rMid * 0.48) };
        const s1b = { x: x2 + nx * (rEnd * 0.42), y: y2 + ny * (rEnd * 0.42) };

        const s2a = { x: x1 - nx * (rStart * 0.42), y: y1 - ny * (rStart * 0.42) };
        const s2m = { x: mx - nx * (rMid * 0.48), y: my - ny * (rMid * 0.48) };
        const s2b = { x: x2 - nx * (rEnd * 0.42), y: y2 - ny * (rEnd * 0.42) };

        return `
          <g ${glow ? `filter="url(#muscleGlow_${uid})"` : ""}>
            <path d="M ${p1L.x.toFixed(1)},${p1L.y.toFixed(1)}
                     Q ${pML.x.toFixed(1)},${pML.y.toFixed(1)} ${p2L.x.toFixed(1)},${p2L.y.toFixed(1)}
                     A ${rEnd},${rEnd} 0 0 1 ${p2R.x.toFixed(1)},${p2R.y.toFixed(1)}
                     Q ${pMR.x.toFixed(1)},${pMR.y.toFixed(1)} ${p1R.x.toFixed(1)},${p1R.y.toFixed(1)}
                     A ${rStart},${rStart} 0 0 1 ${p1L.x.toFixed(1)},${p1L.y.toFixed(1)} Z"
                  fill="${fillUrl}" stroke="#18181b" stroke-width="0.95" stroke-linejoin="round" />
            <path d="M ${s1a.x.toFixed(1)},${s1a.y.toFixed(1)} Q ${s1m.x.toFixed(1)},${s1m.y.toFixed(1)} ${s1b.x.toFixed(1)},${s1b.y.toFixed(1)}"
                  fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="0.65" stroke-linecap="round" />
            <path d="M ${s2a.x.toFixed(1)},${s2a.y.toFixed(1)} Q ${s2m.x.toFixed(1)},${s2m.y.toFixed(1)} ${s2b.x.toFixed(1)},${s2b.y.toFixed(1)}"
                  fill="none" stroke="rgba(9,9,11,0.38)" stroke-width="0.75" stroke-linecap="round" />
          </g>
        `;
      };

      // Realistic 3D-shaded black round-plate dumbbell matching reference picture
      const renderArtDumbbell = (x, y, angle = 0, isHighlightedLoad = false, scale = 0.85) => `
        <g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${angle}) scale(${scale})">
          <!-- Steel Handle -->
          <rect x="-12" y="-2.2" width="24" height="4.4" rx="1.8" fill="url(#dbHandle_${uid})" stroke="#09090b" stroke-width="0.9" />
          <!-- Left Inner & Outer 3D Round Plates -->
          <ellipse cx="-8.5" cy="0" rx="3.4" ry="8.8" fill="url(#dbPlate_${uid})" stroke="#09090b" stroke-width="0.9" />
          <ellipse cx="-12.2" cy="0" rx="3.8" ry="10.2" fill="url(#dbPlate_${uid})" stroke="#09090b" stroke-width="1" />
          <ellipse cx="-13" cy="0" rx="1.6" ry="4.4" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.7" />
          <!-- Right Inner & Outer 3D Round Plates -->
          <ellipse cx="8.5" cy="0" rx="3.4" ry="8.8" fill="url(#dbPlate_${uid})" stroke="#09090b" stroke-width="0.9" />
          <ellipse cx="12.2" cy="0" rx="3.8" ry="10.2" fill="url(#dbPlate_${uid})" stroke="#09090b" stroke-width="1" />
          <ellipse cx="13" cy="0" rx="1.6" ry="4.4" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.7" />
          <!-- Fist / Knuckle Grip Over Handle -->
          <rect x="-4.5" y="-3.3" width="9" height="6.6" rx="2.6" fill="url(#mNeutral_${uid})" stroke="#18181b" stroke-width="0.85" />
          <line x1="-1.5" y1="-3" x2="-1.5" y2="3" stroke="#27272a" stroke-width="0.6" />
          <line x1="1.5" y1="-3" x2="1.5" y2="3" stroke="#27272a" stroke-width="0.6" />
          ${isHighlightedLoad ? `<circle cx="0" cy="0" r="14" fill="none" stroke="rgba(244,63,94,0.28)" stroke-width="1" stroke-dasharray="2 2" />` : ""}
        </g>
      `;

      const renderMotionVector = (x1, y1, x2, y2, color = "#38bdf8", dashed = true) => {
        const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
        return `
          <g>
            <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="2.1" stroke-linecap="round" ${dashed ? 'stroke-dasharray="3.5 2.5"' : ''} />
            <g transform="translate(${x2.toFixed(1)},${y2.toFixed(1)}) rotate(${angle.toFixed(1)})">
              <polygon points="0,0 -6.8,-3.6 -5,0 -6.8,3.6" fill="${color}" />
            </g>
          </g>
        `;
      };

      const renderPhaseSticker = (x, stepLabel, phaseTag, tagColors, tempoBadgeText, figureBody) => `
        <g transform="translate(${x}, 4)">
          <rect x="0" y="0" width="178" height="164" rx="12" fill="#101015" stroke="#2a2a38" stroke-width="1.3" />
          <path d="M0,12 Q0,0 12,0 L166,0 Q178,0 178,12 L178,24 L0,24 Z" fill="#181822" />
          <line x1="0" y1="24" x2="178" y2="24" stroke="#2a2a38" stroke-width="1" />
          <text x="9" y="15.5" fill="#f4f4f5" font-size="9.5" font-weight="800" font-family="Inter, sans-serif">${stepLabel}</text>
          <rect x="96" y="4.5" width="74" height="15" rx="5" fill="${tagColors.bg}" stroke="${tagColors.border}" stroke-width="1" />
          <text x="133" y="14.5" text-anchor="middle" fill="${tagColors.fg}" font-size="7.6" font-weight="700" font-family="JetBrains Mono, monospace">${phaseTag}</text>

          <g transform="translate(0, 24)">
            ${figureBody}
            <rect x="8" y="114" width="162" height="18" rx="6" fill="#181822" stroke="#2e2e3e" stroke-width="1" />
            <text x="89" y="126" text-anchor="middle" fill="#e4e4e7" font-size="8.2" font-weight="700" font-family="JetBrains Mono, monospace">${tempoBadgeText}</text>
          </g>
        </g>
      `;

      const badges = {
        setup: { bg: "rgba(56,189,248,0.16)", border: "rgba(56,189,248,0.5)", fg: "#7dd3fc" },
        ecc: { bg: "rgba(245,158,11,0.18)", border: "rgba(245,158,11,0.55)", fg: "#fcd34d" },
        conc: { bg: "rgba(244,63,94,0.18)", border: "rgba(244,63,94,0.55)", fg: "#fda4af" }
      };

      const buildAnatomicalTriptych = (p1, p2, p3, t1, t2, t3, caption) => `
        <div class="muscle-movement-diagram">
          <svg viewBox="0 0 562 172" class="muscle-movement-diagram__svg" role="img" aria-label="${caption}">
            ${renderSharedDefs()}
            ${renderPhaseSticker(4, "1. SETUP", "ALIGN", badges.setup, t1, p1)}
            ${renderPhaseSticker(192, "2. ECCENTRIC", "3s NEGATIVE", badges.ecc, t2, p2)}
            ${renderPhaseSticker(380, "3. CONCENTRIC", "DRIVE / PEAK", badges.conc, t3, p3)}
          </svg>
          <div class="muscle-movement-caption">
            <span>${caption}</span>
            <span class="muscle-movement-legend">
              <span class="muscle-movement-legend-item" data-kind="primary"><span class="muscle-movement-dot" data-kind="primary"></span>Primary Striated</span>
              <span class="muscle-movement-legend-item" data-kind="secondary"><span class="muscle-movement-dot" data-kind="secondary"></span>Secondary</span>
              <span class="muscle-movement-legend-item" data-kind="path"><span class="muscle-movement-dot" data-kind="path"></span>Path</span>
            </span>
          </div>
        </div>
      `;

      const FLOOR_Y = 104;

      // Sculpted anatomical cranium & jaw profile
      const renderAnatomicalHead = (cx, cy, tiltDeg = 0) => `
        <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${tiltDeg})">
          <!-- Cranium + Jaw -->
          <path d="M -5.5,-4.5 C -6.5,-8.5 3.5,-9.5 6.5,-4.5 C 8.2,-1.5 7.5,2.5 5.2,4.8 L 3.8,7.2 L -1.5,6.8 L -3.5,3.5 C -6,1.8 -6,-1.5 -5.5,-4.5 Z"
                fill="url(#mNeutralRad_${uid})" stroke="#18181b" stroke-width="0.95" />
          <!-- Cheekbone & Brow Contour -->
          <path d="M 1,-4.5 Q 4.5,-2.5 4.2,1.5" fill="none" stroke="rgba(24,24,27,0.45)" stroke-width="0.7" />
          <path d="M -3,-2 C -1.5,-3 0,-2 0,0" fill="none" stroke="rgba(24,24,27,0.45)" stroke-width="0.7" />
        </g>
      `;

      // Sculpted anatomical foot
      const renderAnatomicalFoot = (ax, ay, angleDeg = 0) => `
        <g transform="translate(${ax.toFixed(1)},${ay.toFixed(1)}) rotate(${angleDeg})">
          <path d="M -3.5,-1.5 L 2,-2.2 L 11.5,0.5 C 13,1 13,2.8 11,3 L -3.8,3 C -5,2.8 -5,0 -3.5,-1.5 Z"
                fill="url(#mNeutral_${uid})" stroke="#18181b" stroke-width="0.85" />
          <line x1="4" y1="1.5" x2="10.5" y2="2" stroke="rgba(24,24,27,0.4)" stroke-width="0.6" />
        </g>
      `;

      // Sculpted torso with pectorals, serratus, six-pack rectus abdominis, and compression shorts
      const renderAnatomicalTorso = (hip, shoulder, primary, secondary) => {
        const dx = shoulder.x - hip.x;
        const dy = shoulder.y - hip.y;
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        const len = Math.hypot(dx, dy) || 28;

        const pecFill = fillFor("chest", primary, secondary, true);
        const pecGlow = isHighlighted("chest", primary, secondary);
        const absFill = fillFor("abs", primary, secondary, false);
        const absGlow = isHighlighted("abs", primary, secondary);
        const backFill = fillFor("upperBack", primary, secondary, false);
        const latFill = fillFor("lats", primary, secondary, false);
        const gluteFill = fillFor("glutes", primary, secondary, true);
        const gluteGlow = isHighlighted("glutes", primary, secondary);

        return `
          <g transform="translate(${hip.x.toFixed(1)},${hip.y.toFixed(1)}) rotate(${angle.toFixed(1)})">
            <!-- Rear Lat / Back Silhouette -->
            <path d="M -6.2,-4 L -8.8,-${(len * 0.72).toFixed(1)} L -5.5,-${len.toFixed(1)} L 5.5,-${len.toFixed(1)} L 7.8,-${(len * 0.65).toFixed(1)} L 5.8,-4 Z"
                  fill="${latFill}" stroke="#18181b" stroke-width="0.95" />
            <!-- Upper Back / Trap Ridge -->
            <path d="M -6.5,-${(len * 0.62).toFixed(1)} L -7.8,-${(len * 0.95).toFixed(1)} L -2,-${(len + 2).toFixed(1)} L -2,-${(len * 0.58).toFixed(1)} Z"
                  fill="${backFill}" stroke="#18181b" stroke-width="0.8" />

            <!-- Sculpted Six-Pack Rectus Abdominis & Obliques -->
            <g ${absGlow ? `filter="url(#muscleGlow_${uid})"` : ""}>
              <rect x="-2.2" y="-${(len * 0.56).toFixed(1)}" width="7.2" height="${(len * 0.44).toFixed(1)}" rx="2.5"
                    fill="${absFill}" stroke="#18181b" stroke-width="0.8" />
              <!-- Abdominal Tendinous Intersections -->
              <line x1="-1.8" y1="-${(len * 0.42).toFixed(1)}" x2="4.6" y2="-${(len * 0.42).toFixed(1)}" stroke="#18181b" stroke-width="0.7" />
              <line x1="-1.8" y1="-${(len * 0.28).toFixed(1)}" x2="4.6" y2="-${(len * 0.28).toFixed(1)}" stroke="#18181b" stroke-width="0.7" />
              <line x1="1.6" y1="-${(len * 0.55).toFixed(1)}" x2="1.6" y2="-${(len * 0.14).toFixed(1)}" stroke="#18181b" stroke-width="0.65" />
            </g>

            <!-- Sculpted Pectoralis Major Fan with Striations -->
            <g ${pecGlow ? `filter="url(#muscleGlow_${uid})"` : ""}>
              <path d="M -1.5,-${(len * 0.96).toFixed(1)} C 4.5,-${(len * 0.96).toFixed(1)} 8.6,-${(len * 0.84).toFixed(1)} 7.6,-${(len * 0.62).toFixed(1)} C 5.2,-${(len * 0.56).toFixed(1)} 0.2,-${(len * 0.60).toFixed(1)} -1.5,-${(len * 0.68).toFixed(1)} Z"
                    fill="${pecFill}" stroke="#18181b" stroke-width="0.9" />
              <line x1="0.2" y1="-${(len * 0.86).toFixed(1)}" x2="6.8" y2="-${(len * 0.78).toFixed(1)}" stroke="rgba(255,255,255,0.28)" stroke-width="0.6" />
              <line x1="0.2" y1="-${(len * 0.75).toFixed(1)}" x2="6.6" y2="-${(len * 0.68).toFixed(1)}" stroke="rgba(9,9,11,0.35)" stroke-width="0.65" />
            </g>

            <!-- Gluteus Maximus Cap -->
            <g ${gluteGlow ? `filter="url(#muscleGlow_${uid})"` : ""}>
              <path d="M -6.8,-5 C -9.8,-1.5 -9.2,4.8 -4.8,6.2 L 0.5,5.5 L 0.5,-5 Z"
                    fill="${gluteFill}" stroke="#18181b" stroke-width="0.9" />
            </g>

            <!-- Dark Compression Athletic Shorts -->
            <path d="M -7.5,-4.5 C -8.8,0.5 -7.5,6.8 -3.5,8.2 L 5.8,7.5 C 7.4,4.2 7.2,-1.2 5.8,-4.5 Z"
                  fill="url(#shortsGrad_${uid})" stroke="#09090b" stroke-width="0.95" />
            <path d="M -6.5,1.5 Q 0,3.2 6.2,1.2" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="0.65" />
          </g>
        `;
      };

      // Detailed 3D-shaded anatomical side/three-quarter standing & hinged figure
      const renderSideFigure = ({
        hip = { x: 88, y: 60 },
        torsoDeg = -92,
        torsoLen = 28,
        thighDeg = 86,
        thighLen = 22,
        shinDeg = 92,
        shinLen = 21,
        shoulderDeg = 68,
        upperArmLen = 19,
        forearmDeg = 82,
        forearmLen = 18,
        primary = "quads",
        secondary = "glutes",
        dbAngle = 90,
        dbScale = 0.82,
        showDb = true,
        rearLeg = null,
        vectors = []
      }) => {
        const shoulder = ptOnRay(hip.x, hip.y, torsoDeg, torsoLen);
        const neck = ptOnRay(shoulder.x, shoulder.y, torsoDeg, 4.5);
        const head = ptOnRay(shoulder.x, shoulder.y, torsoDeg, 12.2);

        const knee = ptOnRay(hip.x, hip.y, thighDeg, thighLen);
        const ankleRaw = ptOnRay(knee.x, knee.y, shinDeg, shinLen);
        const ankle = { x: ankleRaw.x, y: Math.min(FLOOR_Y - 2.5, ankleRaw.y) };

        const elbow = ptOnRay(shoulder.x, shoulder.y, shoulderDeg, upperArmLen);
        const wrist = ptOnRay(elbow.x, elbow.y, forearmDeg, forearmLen);

        const quadFill = fillFor("quads", primary, secondary, false);
        const hamFill = fillFor("hamstrings", primary, secondary, false);
        const calfFill = fillFor("calves", primary, secondary, false);
        const deltFill = fillFor("delts", primary, secondary, true);
        const bicepFill = fillFor("biceps", primary, secondary, false);
        const tricepFill = fillFor("triceps", primary, secondary, false);
        const forearmFill = fillFor("forearms", primary, secondary, false);

        const legActive = isHighlighted("quads", primary, secondary) || isHighlighted("hamstrings", primary, secondary);
        const calfActive = isHighlighted("calves", primary, secondary);
        const deltActive = isHighlighted("delts", primary, secondary);
        const armActive = isHighlighted("biceps", primary, secondary) || isHighlighted("triceps", primary, secondary);

        let rearSvg = "";
        if (rearLeg) {
          const rKnee = ptOnRay(hip.x, hip.y, rearLeg.thighDeg, rearLeg.thighLen);
          const rAnkleRaw = ptOnRay(rKnee.x, rKnee.y, rearLeg.shinDeg, rearLeg.shinLen);
          const rAnkle = rearLeg.footOnFloor ? { x: rAnkleRaw.x, y: Math.min(FLOOR_Y - 2.5, rAnkleRaw.y) } : rAnkleRaw;
          rearSvg = `
            <g opacity="0.82">
              ${renderSculptedLimb(hip.x, hip.y, rKnee.x, rKnee.y, 5.4, 4.6, 3.3, `url(#mNeutral_${uid})`, false)}
              ${renderSculptedLimb(rKnee.x, rKnee.y, rAnkle.x, rAnkle.y, 3.4, 3.8, 2.2, `url(#mNeutral_${uid})`, false)}
              ${renderAnatomicalFoot(rAnkle.x, rAnkle.y, rearLeg.footOnFloor ? 0 : 28)}
            </g>
          `;
        }

        const headTilt = torsoDeg + 90;

        return `
          <!-- Studio Floor Shadow & Ground Line -->
          <ellipse cx="${ankle.x.toFixed(1)}" cy="${FLOOR_Y + 1}" rx="22" ry="2.6" fill="rgba(0,0,0,0.55)" />
          <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
          <line x1="8" y1="${FLOOR_Y}" x2="170" y2="${FLOOR_Y}" stroke="#52525b" stroke-width="1.2" />

          ${rearSvg}

          <!-- Lead Leg: Posterior Hamstring Belly + Anterior Sculpted Quad -->
          ${renderSculptedLimb(hip.x - 1.5, hip.y + 1, knee.x - 1, knee.y, 5.2, 4.6, 3.2, hamFill, isHighlighted("hamstrings", primary, secondary))}
          ${renderSculptedLimb(hip.x + 1.5, hip.y, knee.x + 1, knee.y, 5.8, 5.3, 3.6, quadFill, legActive)}
          <!-- Gastrocnemius & Soleus Calf Muscle -->
          ${renderSculptedLimb(knee.x, knee.y, ankle.x, ankle.y, 3.6, 4.3, 2.2, calfFill, calfActive)}
          <!-- Patella / Knee Joint Cap -->
          <circle cx="${knee.x.toFixed(1)}" cy="${knee.y.toFixed(1)}" r="3.4" fill="url(#mNeutralRad_${uid})" stroke="#18181b" stroke-width="0.9" />
          ${renderAnatomicalFoot(ankle.x, ankle.y, 0)}

          <!-- Sculpted Torso, Six-Pack, Pecs & Dark Shorts -->
          ${renderAnatomicalTorso(hip, shoulder, primary, secondary)}

          <!-- Neck & Anatomical Head -->
          ${renderSculptedLimb(shoulder.x, shoulder.y, neck.x, neck.y, 3.4, 3.1, 2.8, `url(#mNeutral_${uid})`, false)}
          ${renderAnatomicalHead(head.x, head.y, headTilt)}

          <!-- Connected Sculpted Arm: Tricep + Bicep + Forearm + Deltoid Cap -->
          ${renderSculptedLimb(shoulder.x - 1, shoulder.y, elbow.x - 1, elbow.y, 3.5, 3.4, 2.5, tricepFill, isHighlighted("triceps", primary, secondary))}
          ${renderSculptedLimb(shoulder.x + 1, shoulder.y, elbow.x + 1, elbow.y, 3.6, 3.6, 2.6, bicepFill, armActive)}
          ${renderSculptedLimb(elbow.x, elbow.y, wrist.x, wrist.y, 3.1, 3.3, 2.0, forearmFill, isHighlighted("forearms", primary, secondary))}

          <!-- 3D Sculpted Deltoid Cap with Striations -->
          <g ${deltActive ? `filter="url(#muscleGlow_${uid})"` : ""}>
            <ellipse cx="${shoulder.x.toFixed(1)}" cy="${(shoulder.y + 1).toFixed(1)}" rx="5.2" ry="5.8"
                     transform="rotate(${(torsoDeg + 90).toFixed(1)} ${shoulder.x.toFixed(1)} ${(shoulder.y + 1).toFixed(1)})"
                     fill="${deltFill}" stroke="#18181b" stroke-width="0.95" />
            <path d="M ${(shoulder.x - 2.5).toFixed(1)},${(shoulder.y - 1.5).toFixed(1)} Q ${shoulder.x.toFixed(1)},${(shoulder.y + 2.5).toFixed(1)} ${(shoulder.x + 2.5).toFixed(1)},${(shoulder.y - 1.5).toFixed(1)}"
                  fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="0.65" />
          </g>

          ${showDb ? renderArtDumbbell(wrist.x, wrist.y, dbAngle, true, dbScale) : ""}
          ${vectors.map(v => renderMotionVector(v.x1, v.y1, v.x2, v.y2, v.color)).join("")}
        `;
      };

      // Detailed 3D supine floor anatomical figure matching the reference image_fb1d5e.png
      const renderSupineFloorFigure = ({
        elbowDeg = -85,
        upperArmLen = 20,
        forearmDeg = -90,
        forearmLen = 19,
        primaryZone = "chest",
        secondaryZone = "triceps",
        dbAngle = 0,
        vector = null
      }) => {
        const hip = { x: 102, y: FLOOR_Y - 6.5 };
        const shoulder = { x: 64, y: FLOOR_Y - 8 };
        const knee = { x: 127, y: FLOOR_Y - 26 };
        const ankle = { x: 148, y: FLOOR_Y - 3 };

        const elbow = ptOnRay(shoulder.x, shoulder.y, elbowDeg, upperArmLen);
        const wrist = ptOnRay(elbow.x, elbow.y, forearmDeg, forearmLen);

        const pecFill = fillFor("chest", primaryZone, secondaryZone, true);
        const pecGlow = isHighlighted("chest", primaryZone, secondaryZone);
        const triFill = fillFor("triceps", primaryZone, secondaryZone, false);
        const triGlow = isHighlighted("triceps", primaryZone, secondaryZone);
        const deltFill = fillFor("delts", primaryZone, secondaryZone, true);

        return `
          <!-- Ground Shadow & Floor -->
          <ellipse cx="98" cy="${FLOOR_Y + 1}" rx="64" ry="2.6" fill="rgba(0,0,0,0.55)" />
          <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
          <line x1="8" y1="${FLOOR_Y}" x2="170" y2="${FLOOR_Y}" stroke="#52525b" stroke-width="1.2" />

          <!-- Background Left Arm & Dumbbell for 3D Depth (matching reference) -->
          <g opacity="0.78">
            ${renderSculptedLimb(shoulder.x + 5, shoulder.y - 3, elbow.x + 7, elbow.y - 5, 3.4, 3.3, 2.5, triFill, false)}
            ${renderSculptedLimb(elbow.x + 7, elbow.y - 5, wrist.x + 8, wrist.y - 6, 3.0, 3.1, 2.0, `url(#mNeutral_${uid})`, false)}
            ${renderArtDumbbell(wrist.x + 8, wrist.y - 6, dbAngle, false, 0.72)}
          </g>

          <!-- Background Bent Leg -->
          <g opacity="0.8">
            ${renderSculptedLimb(hip.x + 3, hip.y - 2, knee.x + 5, knee.y - 2, 5.4, 4.8, 3.4, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(knee.x + 5, knee.y - 2, ankle.x + 6, ankle.y, 3.5, 4.0, 2.2, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalFoot(ankle.x + 6, ankle.y, 0)}
          </g>

          <!-- Head & Neck Resting on Floor -->
          ${renderSculptedLimb(shoulder.x, shoulder.y, 53, FLOOR_Y - 7, 3.5, 3.2, 3.0, `url(#mNeutral_${uid})`, false)}
          ${renderAnatomicalHead(44, FLOOR_Y - 8, -82)}

          <!-- Supine Torso with Six-Pack Abs, Striated Pecs & Dark Shorts -->
          ${renderAnatomicalTorso(hip, shoulder, primaryZone, secondaryZone)}

          <!-- Extra Prominent Anterior Pectoralis Major Fan on Chest -->
          <g ${pecGlow ? `filter="url(#muscleGlow_${uid})"` : ""}>
            <path d="M 65,${FLOOR_Y - 12.5} C 72,${FLOOR_Y - 16.5} 82,${FLOOR_Y - 15.5} 85,${FLOOR_Y - 10.5} C 80,${FLOOR_Y - 8.5} 70,${FLOOR_Y - 8.8} 65,${FLOOR_Y - 12.5} Z"
                  fill="${pecFill}" stroke="#18181b" stroke-width="0.95" />
            <line x1="68" y1="${FLOOR_Y - 12}" x2="82" y2="${FLOOR_Y - 13.2}" stroke="rgba(255,255,255,0.32)" stroke-width="0.65" />
            <line x1="68" y1="${FLOOR_Y - 10.5}" x2="82" y2="${FLOOR_Y - 11.2}" stroke="rgba(9,9,11,0.35)" stroke-width="0.65" />
          </g>

          <!-- Foreground Bent Leg with Sculpted Quad, Hamstring & Calf -->
          ${renderSculptedLimb(hip.x, hip.y + 1, knee.x, knee.y + 1, 5.2, 4.6, 3.2, `url(#mNeutral_${uid})`, false)}
          ${renderSculptedLimb(hip.x, hip.y - 1, knee.x, knee.y - 1, 5.8, 5.3, 3.6, `url(#mNeutral_${uid})`, false)}
          ${renderSculptedLimb(knee.x, knee.y, ankle.x, ankle.y, 3.6, 4.3, 2.2, `url(#mNeutral_${uid})`, false)}
          <circle cx="${knee.x}" cy="${knee.y}" r="3.4" fill="url(#mNeutralRad_${uid})" stroke="#18181b" stroke-width="0.9" />
          ${renderAnatomicalFoot(ankle.x, ankle.y, 0)}

          <!-- Foreground Sculpted Arm -->
          ${renderSculptedLimb(shoulder.x, shoulder.y, elbow.x, elbow.y, 3.8, 3.7, 2.7, triFill, triGlow)}
          ${renderSculptedLimb(elbow.x, elbow.y, wrist.x, wrist.y, 3.2, 3.4, 2.1, `url(#mNeutral_${uid})`, false)}
          <ellipse cx="${shoulder.x}" cy="${shoulder.y - 1.5}" rx="5.2" ry="4.5" fill="${deltFill}" stroke="#18181b" stroke-width="0.95" />

          ${renderArtDumbbell(wrist.x, wrist.y, dbAngle, true, 0.82)}
          ${vector ? renderMotionVector(vector.x1, vector.y1, vector.x2, vector.y2, vector.color) : ""}
        `;
      };

      const diagrams = {
        floor_press: buildAnatomicalTriptych(
          renderSupineFloorFigure({ elbowDeg: -88, forearmDeg: -90, primaryZone: "chest", secondaryZone: "triceps" }),
          renderSupineFloorFigure({ elbowDeg: -22, forearmDeg: -68, primaryZone: "triceps", secondaryZone: "chest", vector: { x1: 68, y1: 58, x2: 78, y2: 86, color: "#f59e0b" } }),
          renderSupineFloorFigure({ elbowDeg: -88, forearmDeg: -90, primaryZone: "chest", secondaryZone: "triceps", vector: { x1: 78, y1: 86, x2: 68, y2: 56, color: "#f43f5e" } }),
          "45° Neutral Wrist Stack",
          "3s Lower • Triceps Kiss Floor",
          "1s Pause • Press to Lockout",
          "Floor Press • Striated pectorals & triceps with 45° neutral wrist alignment"
        ),
        single_row: buildAnatomicalTriptych(
          `
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            <rect x="26" y="76" width="60" height="5.5" rx="2" fill="#27273a" stroke="#52525b" stroke-width="1" />
            <line x1="32" y1="81.5" x2="32" y2="${FLOOR_Y}" stroke="#52525b" stroke-width="4" />
            <line x1="80" y1="81.5" x2="80" y2="${FLOOR_Y}" stroke="#52525b" stroke-width="4" />
            ${renderSculptedLimb(56, 76, 56, FLOOR_Y - 2, 4.6, 4.4, 2.8, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalTorso({ x: 56, y: 54 }, { x: 108, y: 50 }, "lats", "upperBack")}
            ${renderAnatomicalHead(119, 43, 12)}
            ${renderSculptedLimb(94, 51, 94, 69, 3.6, 3.5, 2.6, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(94, 69, 94, 87, 3.1, 3.2, 2.0, `url(#mNeutral_${uid})`, false)}
            <ellipse cx="94" cy="51" rx="4.8" ry="4.5" fill="url(#mSecondaryRad_${uid})" stroke="#18181b" stroke-width="0.9" />
            ${renderArtDumbbell(94, 88, 0, false, 0.78)}
          `,
          `
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            <rect x="26" y="76" width="60" height="5.5" rx="2" fill="#27273a" stroke="#52525b" stroke-width="1" />
            <line x1="32" y1="81.5" x2="32" y2="${FLOOR_Y}" stroke="#52525b" stroke-width="4" />
            <line x1="80" y1="81.5" x2="80" y2="${FLOOR_Y}" stroke="#52525b" stroke-width="4" />
            ${renderSculptedLimb(56, 76, 56, FLOOR_Y - 2, 4.6, 4.4, 2.8, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalTorso({ x: 56, y: 54 }, { x: 108, y: 50 }, "lats", "upperBack")}
            ${renderAnatomicalHead(119, 43, 12)}
            ${renderSculptedLimb(94, 51, 74, 40, 3.6, 3.6, 2.6, `url(#mSecondary_${uid})`, true)}
            ${renderSculptedLimb(74, 40, 68, 62, 3.1, 3.3, 2.0, `url(#mNeutral_${uid})`, false)}
            <ellipse cx="94" cy="51" rx="4.8" ry="4.5" fill="url(#mSecondaryRad_${uid})" stroke="#18181b" stroke-width="0.9" />
            ${renderArtDumbbell(68, 64, 0, true, 0.78)}
            ${renderMotionVector(90, 80, 72, 66, "#f59e0b")}
          `,
          `
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            <rect x="26" y="76" width="60" height="5.5" rx="2" fill="#27273a" stroke="#52525b" stroke-width="1" />
            <line x1="32" y1="81.5" x2="32" y2="${FLOOR_Y}" stroke="#52525b" stroke-width="4" />
            <line x1="80" y1="81.5" x2="80" y2="${FLOOR_Y}" stroke="#52525b" stroke-width="4" />
            ${renderSculptedLimb(56, 76, 56, FLOOR_Y - 2, 4.6, 4.4, 2.8, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalTorso({ x: 56, y: 54 }, { x: 108, y: 50 }, "lats", "upperBack")}
            ${renderAnatomicalHead(119, 43, 12)}
            ${renderSculptedLimb(94, 51, 70, 38, 3.7, 3.7, 2.7, `url(#mPrimary_${uid})`, true)}
            ${renderSculptedLimb(70, 38, 64, 58, 3.1, 3.3, 2.0, `url(#mNeutral_${uid})`, false)}
            <ellipse cx="94" cy="51" rx="5" ry="4.6" fill="url(#mPrimaryRad_${uid})" stroke="#18181b" stroke-width="0.9" />
            ${renderArtDumbbell(64, 60, 0, true, 0.80)}
            ${renderMotionVector(72, 66, 90, 82, "#f43f5e")}
          `,
          "Neutral Grip • Flat Torso",
          "Drive Elbow to Hip Pocket",
          "1s Lat Squeeze • 3s Lower",
          "Single-Arm Row • Striated latissimus dorsi & rhomboid hip-pocket pull"
        ),
        lateral_raise: buildAnatomicalTriptych(
          renderSideFigure({ shoulderDeg: 82, forearmDeg: 88, primary: "delts", secondary: "upperBack" }),
          renderSideFigure({ shoulderDeg: 118, forearmDeg: 102, primary: "delts", secondary: "upperBack", vectors: [{ x1: 68, y1: 66, x2: 84, y2: 84, color: "#f59e0b" }] }),
          renderSideFigure({ shoulderDeg: 162, forearmDeg: 148, primary: "delts", secondary: "upperBack", vectors: [{ x1: 84, y1: 84, x2: 64, y2: 52, color: "#f43f5e" }] }),
          "Soft Elbow • Thumbs Neutral",
          "3s Controlled Descent",
          "Shoulder Height • Side Delt Peak",
          "Lateral Raise • Highlighted lateral deltoid cap & upper trapezius"
        ),
        hammer_curl: buildAnatomicalTriptych(
          renderSideFigure({ shoulderDeg: 86, forearmDeg: 88, primary: "biceps", secondary: "forearms" }),
          renderSideFigure({ shoulderDeg: 88, forearmDeg: 12, primary: "biceps", secondary: "forearms", dbAngle: 90, vectors: [{ x1: 106, y1: 58, x2: 92, y2: 82, color: "#f59e0b" }] }),
          renderSideFigure({ shoulderDeg: 88, forearmDeg: -26, primary: "biceps", secondary: "forearms", dbAngle: 90, vectors: [{ x1: 92, y1: 82, x2: 106, y2: 52, color: "#f43f5e" }] }),
          "Thumbs Up • Elbow Pinned",
          "3s Lower • Zero Wrist Roll",
          "1s Bicep/Brachialis Squeeze",
          "Hammer Curl • Sculpted biceps brachii, brachialis & brachioradialis"
        ),
        goblet_squat: buildAnatomicalTriptych(
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 88, shinDeg: 90, shoulderDeg: 78, forearmDeg: 25, primary: "quads", secondary: "glutes", dbAngle: 90 }),
          renderSideFigure({ hip: { x: 76, y: 74 }, torsoDeg: -68, thighDeg: 22, shinDeg: 104, shoulderDeg: 75, forearmDeg: 12, primary: "quads", secondary: "glutes", dbAngle: 90, vectors: [{ x1: 88, y1: 44, x2: 76, y2: 70, color: "#f59e0b" }] }),
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 88, shinDeg: 90, shoulderDeg: 78, forearmDeg: 25, primary: "quads", secondary: "glutes", dbAngle: 90, vectors: [{ x1: 76, y1: 70, x2: 88, y2: 44, color: "#f43f5e" }] }),
          "Upright Chest • Bell at Sternum",
          "3s Descent • 1s Bottom Pause",
          "Mid-Foot Drive to Lockout",
          "Goblet / Front Squat • Striated quadriceps & gluteus maximus loading"
        ),
        rdl: buildAnatomicalTriptych(
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 86, shinDeg: 92, shoulderDeg: 88, forearmDeg: 90, primary: "hamstrings", secondary: "glutes" }),
          renderSideFigure({ hip: { x: 74, y: 64 }, torsoDeg: -36, thighDeg: 74, shinDeg: 94, shoulderDeg: 86, forearmDeg: 88, primary: "hamstrings", secondary: "glutes", vectors: [{ x1: 88, y1: 58, x2: 74, y2: 64, color: "#f59e0b" }] }),
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 86, shinDeg: 92, shoulderDeg: 88, forearmDeg: 90, primary: "hamstrings", secondary: "glutes", vectors: [{ x1: 74, y1: 64, x2: 88, y2: 58, color: "#f43f5e" }] }),
          "Soft Knees • Lats Packed",
          "3s Hip Hinge • Ham Stretch",
          "Glute Drive • Neutral Spine",
          "Romanian Deadlift • Highlighted posterior hamstrings & glutes"
        ),
        bulgarian: buildAnatomicalTriptych(
          `<rect x="22" y="82" width="22" height="${FLOOR_Y - 82}" rx="3" fill="#27273a" stroke="#52525b" stroke-width="1" />` +
          renderSideFigure({ hip: { x: 94, y: 58 }, torsoDeg: -90, thighDeg: 62, shinDeg: 108, shoulderDeg: 88, forearmDeg: 90, primary: "quads", secondary: "glutes", rearLeg: { thighDeg: 132, thighLen: 22, shinDeg: 145, shinLen: 18, footOnFloor: false } }),
          `<rect x="22" y="82" width="22" height="${FLOOR_Y - 82}" rx="3" fill="#27273a" stroke="#52525b" stroke-width="1" />` +
          renderSideFigure({ hip: { x: 94, y: 72 }, torsoDeg: -78, thighDeg: 36, shinDeg: 102, shoulderDeg: 88, forearmDeg: 90, primary: "quads", secondary: "glutes", rearLeg: { thighDeg: 124, thighLen: 22, shinDeg: 120, shinLen: 18, footOnFloor: false }, vectors: [{ x1: 94, y1: 58, x2: 94, y2: 71, color: "#f59e0b" }] }),
          `<rect x="22" y="82" width="22" height="${FLOOR_Y - 82}" rx="3" fill="#27273a" stroke="#52525b" stroke-width="1" />` +
          renderSideFigure({ hip: { x: 94, y: 58 }, torsoDeg: -90, thighDeg: 62, shinDeg: 108, shoulderDeg: 88, forearmDeg: 90, primary: "quads", secondary: "glutes", rearLeg: { thighDeg: 132, thighLen: 22, shinDeg: 145, shinLen: 18, footOnFloor: false }, vectors: [{ x1: 94, y1: 71, x2: 94, y2: 58, color: "#f43f5e" }] }),
          "Split Stance • Front Shin",
          "3s Lower • Knee Tracks Toe",
          "Drive Through Front Heel",
          "Split Squat / Lunge • Unilateral quad & glute muscular emphasis"
        ),
        overhead_press: buildAnatomicalTriptych(
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 88, shinDeg: 90, shoulderDeg: 45, forearmDeg: -45, primary: "delts", secondary: "triceps", dbAngle: 0 }),
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 88, shinDeg: 90, shoulderDeg: 45, forearmDeg: -45, primary: "delts", secondary: "triceps", dbAngle: 0, vectors: [{ x1: 104, y1: 10, x2: 104, y2: 28, color: "#f59e0b" }] }),
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 88, shinDeg: 90, shoulderDeg: -72, forearmDeg: -82, primary: "delts", secondary: "triceps", dbAngle: 0, vectors: [{ x1: 104, y1: 28, x2: 96, y2: 8, color: "#f43f5e" }] }),
          "Neutral Grip • Ribs Down",
          "3s Lower to Front Delts",
          "Press Overhead • Brace Core",
          "Neutral Overhead Press • Anterior/medial deltoids & triceps brachii"
        ),
        incline_row: buildAnatomicalTriptych(
          `
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            <line x1="34" y1="${FLOOR_Y}" x2="88" y2="58" stroke="#27273a" stroke-width="7" stroke-linecap="round" />
            ${renderAnatomicalTorso({ x: 46, y: 88 }, { x: 90, y: 54 }, "upperBack", "lats")}
            ${renderAnatomicalHead(98, 45, 34)}
            ${renderSculptedLimb(78, 63, 81, 75, 3.5, 3.4, 2.5, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(81, 75, 82, 87, 3.0, 3.1, 2.0, `url(#mNeutral_${uid})`, false)}
            <ellipse cx="78" cy="63" rx="4.6" ry="4.4" fill="url(#mNeutralRad_${uid})" stroke="#18181b" stroke-width="0.9" />
            ${renderArtDumbbell(82, 88, 0, false, 0.78)}
          `,
          `
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            <line x1="34" y1="${FLOOR_Y}" x2="88" y2="58" stroke="#27273a" stroke-width="7" stroke-linecap="round" />
            ${renderAnatomicalTorso({ x: 46, y: 88 }, { x: 90, y: 54 }, "upperBack", "lats")}
            ${renderAnatomicalHead(98, 45, 34)}
            ${renderSculptedLimb(78, 63, 58, 52, 3.6, 3.5, 2.6, `url(#mSecondary_${uid})`, true)}
            ${renderSculptedLimb(58, 52, 56, 72, 3.0, 3.2, 2.0, `url(#mNeutral_${uid})`, false)}
            <ellipse cx="78" cy="63" rx="4.8" ry="4.5" fill="url(#mSecondaryRad_${uid})" stroke="#18181b" stroke-width="0.9" />
            ${renderArtDumbbell(56, 74, 0, true, 0.78)}
            ${renderMotionVector(78, 84, 60, 74, "#f59e0b")}
          `,
          `
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            <line x1="34" y1="${FLOOR_Y}" x2="88" y2="58" stroke="#27273a" stroke-width="7" stroke-linecap="round" />
            ${renderAnatomicalTorso({ x: 46, y: 88 }, { x: 90, y: 54 }, "upperBack", "lats")}
            ${renderAnatomicalHead(98, 45, 34)}
            ${renderSculptedLimb(78, 63, 56, 50, 3.7, 3.6, 2.7, `url(#mPrimary_${uid})`, true)}
            ${renderSculptedLimb(56, 50, 54, 70, 3.1, 3.2, 2.0, `url(#mNeutral_${uid})`, false)}
            <ellipse cx="78" cy="63" rx="5.0" ry="4.6" fill="url(#mPrimaryRad_${uid})" stroke="#18181b" stroke-width="0.9" />
            ${renderArtDumbbell(54, 72, 0, true, 0.80)}
            ${renderMotionVector(60, 74, 78, 84, "#f43f5e")}
          `,
          "Chest / Hinge Braced",
          "3s Stretch Release",
          "1.5s Mid-Back Squeeze",
          "Chest-Supported / Bent Row • Rhomboids, mid-traps & latissimus dorsi"
        ),
        glute_bridge: buildAnatomicalTriptych(
          `
            <ellipse cx="96" cy="${FLOOR_Y + 1}" rx="62" ry="2.5" fill="rgba(0,0,0,0.55)" />
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderAnatomicalHead(38, FLOOR_Y - 8, -82)}
            ${renderAnatomicalTorso({ x: 96, y: FLOOR_Y - 6 }, { x: 52, y: FLOOR_Y - 7 }, "glutes", "hamstrings")}
            ${renderSculptedLimb(96, FLOOR_Y - 6, 122, FLOOR_Y - 26, 5.4, 4.9, 3.4, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(122, FLOOR_Y - 26, 142, FLOOR_Y - 3, 3.5, 4.1, 2.2, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalFoot(142, FLOOR_Y - 3, 0)}
            ${renderArtDumbbell(98, FLOOR_Y - 14, 0, false, 0.78)}
          `,
          `
            <ellipse cx="96" cy="${FLOOR_Y + 1}" rx="62" ry="2.5" fill="rgba(0,0,0,0.55)" />
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderAnatomicalHead(38, FLOOR_Y - 8, -82)}
            ${renderAnatomicalTorso({ x: 96, y: FLOOR_Y - 28 }, { x: 52, y: FLOOR_Y - 7 }, "glutes", "hamstrings")}
            ${renderSculptedLimb(96, FLOOR_Y - 28, 122, FLOOR_Y - 28, 5.5, 5.0, 3.4, `url(#mSecondary_${uid})`, true)}
            ${renderSculptedLimb(122, FLOOR_Y - 28, 142, FLOOR_Y - 3, 3.5, 4.1, 2.2, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalFoot(142, FLOOR_Y - 3, 0)}
            ${renderArtDumbbell(98, FLOOR_Y - 36, 0, true, 0.78)}
            ${renderMotionVector(96, FLOOR_Y - 32, 96, FLOOR_Y - 12, "#f59e0b")}
          `,
          `
            <ellipse cx="96" cy="${FLOOR_Y + 1}" rx="62" ry="2.5" fill="rgba(0,0,0,0.55)" />
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderAnatomicalHead(38, FLOOR_Y - 8, -82)}
            ${renderAnatomicalTorso({ x: 96, y: FLOOR_Y - 30 }, { x: 52, y: FLOOR_Y - 7 }, "glutes", "hamstrings")}
            ${renderSculptedLimb(96, FLOOR_Y - 30, 122, FLOOR_Y - 30, 5.6, 5.1, 3.5, `url(#mSecondary_${uid})`, true)}
            ${renderSculptedLimb(122, FLOOR_Y - 30, 142, FLOOR_Y - 3, 3.5, 4.1, 2.2, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalFoot(142, FLOOR_Y - 3, 0)}
            ${renderArtDumbbell(98, FLOOR_Y - 38, 0, true, 0.80)}
            ${renderMotionVector(96, FLOOR_Y - 12, 96, FLOOR_Y - 32, "#f43f5e")}
          `,
          "Hip Crease Bell Load",
          "2.5s Controlled Lower",
          "2s Top Glute Squeeze",
          "Hip Thrust / Glute Bridge • Peak gluteus maximus & hamstring lockout"
        ),
        calf_raise: buildAnatomicalTriptych(
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 89, shinDeg: 90, shinLen: 21, primary: "calves", secondary: null }),
          renderSideFigure({ hip: { x: 88, y: 54 }, torsoDeg: -90, thighDeg: 89, shinDeg: 90, shinLen: 18, primary: "calves", secondary: null, vectors: [{ x1: 88, y1: 92, x2: 88, y2: 100, color: "#f59e0b" }] }),
          renderSideFigure({ hip: { x: 88, y: 50 }, torsoDeg: -90, thighDeg: 89, shinDeg: 90, shinLen: 15, primary: "calves", secondary: null, vectors: [{ x1: 88, y1: 100, x2: 88, y2: 90, color: "#f43f5e" }] }),
          "Ball of Foot Braced",
          "2s Smooth Descent",
          "2s High Calf Squeeze",
          "Calf Raise • Striated gastrocnemius & soleus plantarflexion"
        ),
        core_deadbug: buildAnatomicalTriptych(
          `
            <ellipse cx="86" cy="${FLOOR_Y + 1}" rx="54" ry="2.5" fill="rgba(0,0,0,0.55)" />
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderAnatomicalHead(38, FLOOR_Y - 8, -82)}
            ${renderAnatomicalTorso({ x: 96, y: FLOOR_Y - 6 }, { x: 52, y: FLOOR_Y - 7 }, "abs", "quads")}
            ${renderSculptedLimb(68, FLOOR_Y - 8, 68, FLOOR_Y - 26, 3.5, 3.4, 2.5, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(68, FLOOR_Y - 26, 68, FLOOR_Y - 45, 3.0, 3.1, 2.0, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(96, FLOOR_Y - 6, 96, FLOOR_Y - 28, 5.2, 4.8, 3.3, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(96, FLOOR_Y - 28, 118, FLOOR_Y - 28, 3.4, 3.8, 2.2, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalFoot(118, FLOOR_Y - 28, -90)}
            ${renderArtDumbbell(68, FLOOR_Y - 48, 0, false, 0.76)}
          `,
          `
            <ellipse cx="86" cy="${FLOOR_Y + 1}" rx="54" ry="2.5" fill="rgba(0,0,0,0.55)" />
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderAnatomicalHead(38, FLOOR_Y - 8, -82)}
            ${renderAnatomicalTorso({ x: 96, y: FLOOR_Y - 6 }, { x: 52, y: FLOOR_Y - 7 }, "abs", "quads")}
            ${renderSculptedLimb(68, FLOOR_Y - 8, 44, FLOOR_Y - 25, 3.5, 3.4, 2.3, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(96, FLOOR_Y - 6, 138, FLOOR_Y - 14, 5.2, 4.6, 2.5, `url(#mSecondary_${uid})`, true)}
            ${renderAnatomicalFoot(138, FLOOR_Y - 14, -75)}
            ${renderArtDumbbell(40, FLOOR_Y - 27, -20, true, 0.76)}
            ${renderMotionVector(66, FLOOR_Y - 38, 46, FLOOR_Y - 25, "#f59e0b")}
          `,
          `
            <ellipse cx="86" cy="${FLOOR_Y + 1}" rx="54" ry="2.5" fill="rgba(0,0,0,0.55)" />
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderAnatomicalHead(38, FLOOR_Y - 8, -82)}
            ${renderAnatomicalTorso({ x: 96, y: FLOOR_Y - 6 }, { x: 52, y: FLOOR_Y - 7 }, "abs", "quads")}
            ${renderSculptedLimb(68, FLOOR_Y - 8, 68, FLOOR_Y - 26, 3.5, 3.4, 2.5, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(68, FLOOR_Y - 26, 68, FLOOR_Y - 45, 3.0, 3.1, 2.0, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(96, FLOOR_Y - 6, 96, FLOOR_Y - 28, 5.2, 4.8, 3.3, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(96, FLOOR_Y - 28, 118, FLOOR_Y - 28, 3.4, 3.8, 2.2, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalFoot(118, FLOOR_Y - 28, -90)}
            ${renderArtDumbbell(68, FLOOR_Y - 48, 0, true, 0.76)}
            ${renderMotionVector(46, FLOOR_Y - 25, 66, FLOOR_Y - 38, "#f43f5e")}
          `,
          "Low Back Glued Flat",
          "3s Slow Contra Reach",
          "1s Hold • Ribs Locked",
          "Weighted Dead Bug • Glowing six-pack rectus abdominis anti-extension"
        ),
        skull_crusher: buildAnatomicalTriptych(
          renderSupineFloorFigure({ elbowDeg: -96, forearmDeg: -90, primaryZone: "triceps", secondaryZone: "delts" }),
          renderSupineFloorFigure({ elbowDeg: -112, upperArmLen: 18, forearmDeg: -18, forearmLen: 17, primaryZone: "triceps", secondaryZone: "delts", dbAngle: 88, vector: { x1: 64, y1: 60, x2: 46, y2: 86, color: "#f59e0b" } }),
          renderSupineFloorFigure({ elbowDeg: -96, forearmDeg: -90, primaryZone: "triceps", secondaryZone: "delts", vector: { x1: 46, y1: 86, x2: 64, y2: 58, color: "#f43f5e" } }),
          "Neutral Grip • 15° Back",
          "3s Lower Over/By Ears",
          "Extend Elbows Cleanly",
          "Floor Neutral Skull Crusher • Realistic overhead/ear path & triceps brachii stretch"
        ),
        overhead_tricep: buildAnatomicalTriptych(
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 88, shinDeg: 90, shoulderDeg: -75, forearmDeg: -85, primary: "triceps", secondary: "abs", dbAngle: 0 }),
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 88, shinDeg: 90, shoulderDeg: -75, forearmDeg: 18, primary: "triceps", secondary: "abs", dbAngle: 0, vectors: [{ x1: 94, y1: 12, x2: 76, y2: 38, color: "#f59e0b" }] }),
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 88, shinDeg: 90, shoulderDeg: -75, forearmDeg: -85, primary: "triceps", secondary: "abs", dbAngle: 0, vectors: [{ x1: 76, y1: 38, x2: 94, y2: 10, color: "#f43f5e" }] }),
          "Both Palms Cup Bell",
          "3s Long-Head Stretch",
          "Extend to Overhead Lock",
          "Overhead Tricep Extension • Long-head triceps brachii stretch & lockout"
        ),
        plank_pull: buildAnatomicalTriptych(
          `
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderSculptedLimb(36, 92, 66, 80, 4.8, 4.4, 3.0, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalTorso({ x: 64, y: 80 }, { x: 108, y: 62 }, "abs", "delts")}
            ${renderAnatomicalHead(119, 55, 22)}
            ${renderSculptedLimb(98, 66, 98, 84, 3.5, 3.4, 2.5, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(98, 84, 98, FLOOR_Y - 2, 3.0, 3.1, 2.0, `url(#mNeutral_${uid})`, false)}
            <ellipse cx="98" cy="66" rx="4.6" ry="4.4" fill="url(#mSecondaryRad_${uid})" stroke="#18181b" stroke-width="0.9" />
            ${renderArtDumbbell(82, FLOOR_Y - 5, 0, false, 0.76)}
          `,
          `
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderSculptedLimb(36, 92, 66, 80, 4.8, 4.4, 3.0, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalTorso({ x: 64, y: 80 }, { x: 108, y: 62 }, "abs", "delts")}
            ${renderAnatomicalHead(119, 55, 22)}
            ${renderSculptedLimb(98, 66, 98, 84, 3.5, 3.4, 2.5, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(98, 84, 98, FLOOR_Y - 2, 3.0, 3.1, 2.0, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(94, 68, 74, 98, 3.1, 3.2, 2.0, `url(#mNeutral_${uid})`, false)}
            ${renderArtDumbbell(72, FLOOR_Y - 5, 0, true, 0.76)}
            ${renderMotionVector(84, FLOOR_Y - 9, 74, FLOOR_Y - 9, "#f59e0b")}
          `,
          `
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderSculptedLimb(36, 92, 66, 80, 4.8, 4.4, 3.0, `url(#mNeutral_${uid})`, false)}
            ${renderAnatomicalTorso({ x: 64, y: 80 }, { x: 108, y: 62 }, "abs", "delts")}
            ${renderAnatomicalHead(119, 55, 22)}
            ${renderSculptedLimb(98, 66, 98, 84, 3.5, 3.4, 2.5, `url(#mNeutral_${uid})`, false)}
            ${renderSculptedLimb(98, 84, 98, FLOOR_Y - 2, 3.0, 3.1, 2.0, `url(#mNeutral_${uid})`, false)}
            <ellipse cx="98" cy="66" rx="4.6" ry="4.4" fill="url(#mSecondaryRad_${uid})" stroke="#18181b" stroke-width="0.9" />
            ${renderArtDumbbell(66, FLOOR_Y - 5, 0, true, 0.76)}
          `,
          "Wide Feet • Hips Level",
          "Pull Across Under Torso",
          "Re-Plant • Zero Hip Twist",
          "High-Plank Pull-Through • Anti-rotation core & oblique tension"
        ),
        hamstring_curl: buildAnatomicalTriptych(
          `
            <ellipse cx="86" cy="${FLOOR_Y + 1}" rx="56" ry="2.5" fill="rgba(0,0,0,0.55)" />
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderAnatomicalHead(120, FLOOR_Y - 8, 82)}
            ${renderAnatomicalTorso({ x: 68, y: FLOOR_Y - 6 }, { x: 110, y: FLOOR_Y - 7 }, "hamstrings", "calves")}
            ${renderSculptedLimb(68, FLOOR_Y - 6, 48, FLOOR_Y - 6, 5.4, 4.9, 3.4, `url(#mPrimary_${uid})`, true)}
            ${renderSculptedLimb(48, FLOOR_Y - 6, 26, FLOOR_Y - 6, 3.5, 4.1, 2.2, `url(#mSecondary_${uid})`, true)}
            ${renderArtDumbbell(22, FLOOR_Y - 6, 90, false, 0.74)}
          `,
          `
            <ellipse cx="86" cy="${FLOOR_Y + 1}" rx="56" ry="2.5" fill="rgba(0,0,0,0.55)" />
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderAnatomicalHead(120, FLOOR_Y - 8, 82)}
            ${renderAnatomicalTorso({ x: 68, y: FLOOR_Y - 6 }, { x: 110, y: FLOOR_Y - 7 }, "hamstrings", "calves")}
            ${renderSculptedLimb(68, FLOOR_Y - 6, 54, FLOOR_Y - 34, 3.6, 4.2, 2.2, `url(#mPrimary_${uid})`, true)}
            ${renderArtDumbbell(52, FLOOR_Y - 37, 25, true, 0.74)}
            ${renderMotionVector(26, FLOOR_Y - 12, 48, FLOOR_Y - 32, "#f59e0b")}
          `,
          `
            <ellipse cx="86" cy="${FLOOR_Y + 1}" rx="56" ry="2.5" fill="rgba(0,0,0,0.55)" />
            <rect x="8" y="${FLOOR_Y}" width="162" height="4" rx="2" fill="#27273a" />
            ${renderAnatomicalHead(120, FLOOR_Y - 8, 82)}
            ${renderAnatomicalTorso({ x: 68, y: FLOOR_Y - 6 }, { x: 110, y: FLOOR_Y - 7 }, "hamstrings", "calves")}
            ${renderSculptedLimb(68, FLOOR_Y - 6, 58, FLOOR_Y - 38, 3.7, 4.3, 2.2, `url(#mPrimary_${uid})`, true)}
            ${renderArtDumbbell(56, FLOOR_Y - 41, 15, true, 0.76)}
            ${renderMotionVector(48, FLOOR_Y - 32, 26, FLOOR_Y - 12, "#f43f5e")}
          `,
          "Bell Clamped Between Feet",
          "3s Controlled Extension",
          "1s Peak Hamstring Curl",
          "Lying DB Hamstring Curl • Direct biceps femoris & calf knee flexion"
        ),
        sumo_squat: buildAnatomicalTriptych(
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 74, shinDeg: 96, shoulderDeg: 86, forearmDeg: 88, primary: "quads", secondary: "glutes", dbAngle: 90 }),
          renderSideFigure({ hip: { x: 80, y: 74 }, torsoDeg: -74, thighDeg: 32, shinDeg: 102, shoulderDeg: 86, forearmDeg: 88, primary: "quads", secondary: "glutes", dbAngle: 90, vectors: [{ x1: 88, y1: 58, x2: 80, y2: 73, color: "#f59e0b" }] }),
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 74, shinDeg: 96, shoulderDeg: 86, forearmDeg: 88, primary: "quads", secondary: "glutes", dbAngle: 90, vectors: [{ x1: 80, y1: 73, x2: 88, y2: 58, color: "#f43f5e" }] }),
          "Wide 40° Toe Turnout",
          "3s Drop • Knees Over Toes",
          "Drive Heels • Inner Thighs",
          "Wide Sumo Squat • Inner thigh adductors, VMO quads & glutes"
        ),
        warmup_upper: buildAnatomicalTriptych(
          renderSideFigure({ shoulderDeg: 86, forearmDeg: 88, primary: "delts", secondary: "upperBack", showDb: false }),
          renderSideFigure({ shoulderDeg: -35, forearmDeg: -25, primary: "delts", secondary: "upperBack", showDb: false }) + `<circle cx="96" cy="36" r="14" fill="none" stroke="#38bdf8" stroke-width="1.8" stroke-dasharray="3.5 2.5" />`,
          renderSideFigure({ shoulderDeg: -70, forearmDeg: -78, primary: "delts", secondary: "upperBack", dbAngle: 0, dbScale: 0.72 }),
          "Scapular & Shoulder Prep",
          "Controlled Circle Arcs",
          "10–15 lb Light Prime Set",
          "Upper Warm-Up • Deltoid & scapular stabilizer priming"
        ),
        warmup_lower: buildAnatomicalTriptych(
          renderSideFigure({ hip: { x: 82, y: 62 }, torsoDeg: -50, thighDeg: 82, shinDeg: 94, shoulderDeg: 88, forearmDeg: 88, primary: "hamstrings", secondary: "glutes", showDb: false }),
          renderSideFigure({ hip: { x: 78, y: 74 }, torsoDeg: -72, thighDeg: 26, shinDeg: 102, shoulderDeg: 82, forearmDeg: 45, primary: "quads", secondary: "glutes", showDb: false }),
          renderSideFigure({ hip: { x: 88, y: 58 }, torsoDeg: -90, thighDeg: 88, shinDeg: 90, shoulderDeg: 78, forearmDeg: 25, primary: "quads", secondary: "glutes", dbAngle: 90, dbScale: 0.72 }),
          "Hip Hinge & Ankle Rocks",
          "2s Pause Squat Mobility",
          "15 lb Light Prime Set",
          "Lower Warm-Up • Hip, hamstring & quadriceps activation"
        )
      };

      return diagrams[type] || diagrams.warmup_upper;
    }


function renderProtectionIcon() {
  return `<svg class="protection-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`;
}
