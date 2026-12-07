const RUN_PLAN_DAYS = [
  { id: "mon", label: "Mon", fullName: "Monday", dateOffset: 0, slotType: "caution", badge: "Upper + Abs", guidance: "Upper Body A + Abs day. Keep any conditioning separate or skip running to protect recovery for Tuesday lower body." },
  { id: "tue", label: "Tue", fullName: "Tuesday", dateOffset: 1, slotType: "caution", badge: "Lower A", guidance: "Heavy-effort leg day with 10–35 lb dumbbells. Avoid running right before or after so quad/hamstring output and recovery aren't blunted." },
  { id: "wed", label: "Wed", fullName: "Wednesday", dateOffset: 2, slotType: "light", badge: "Light / Easy Option", guidance: "Good slot for a brief, easy 15–20 min conversational jog or brisk walk if legs feel fresh and outer elbows are calm." },
  { id: "thu", label: "Thu", fullName: "Thursday", dateOffset: 3, slotType: "caution", badge: "Upper + Abs", guidance: "Upper Body B + Abs day. Keep extra cardio minimal or off so your energy goes into upper hypertrophy and Friday leg prep." },
  { id: "fri", label: "Fri", fullName: "Friday", dateOffset: 4, slotType: "caution", badge: "Lower B", guidance: "Second lower-body session of the week. Avoid hard running on Friday so calves, quads, and glutes can recover cleanly." },
  { id: "sat", label: "Sat", fullName: "Saturday", dateOffset: 5, slotType: "primary", badge: "Primary Window", guidance: "Best primary conditioning window: 20–30 min low-stakes easy aerobic run after Friday's leg session (keep pace conversational, never hard), with Sunday left for recovery." },
  { id: "sun", label: "Sun", fullName: "Sunday", dateOffset: 6, slotType: "rest", badge: "True Rest / Walk", guidance: "Best kept as true rest or an optional light walk to recharge joints, tendons, and calories before Monday Upper Body A." }
];

const RUN_PRESETS = [
  {
    id: "easy_conversational",
    title: "Easy Conversational Jog",
    target: "20–30 min • RPE 4–5/10",
    summary: "Nose-breathing / full-sentence pace. Builds aerobic base and work capacity without taxing leg recovery or spiking hunger."
  },
  {
    id: "light_flush",
    title: "Light Recovery Flush",
    target: "15–20 min • RPE 3–4/10",
    summary: "Very relaxed pace or walk-jog mix on Wednesday/Saturday to boost circulation with minimal joint impact."
  },
  {
    id: "rest_walk",
    title: "True Rest / Light Walk",
    target: "15–25 min Walk • RPE 2–3/10",
    summary: "Zero running impact—ideal on Sunday or whenever lower-body soreness or elbow tightness is present."
  }
];