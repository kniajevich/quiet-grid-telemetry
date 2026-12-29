export function analyzeFrame(frame, thresholds = {}) {
  const cfg = {
    nominalV: thresholds.nominalV ?? 230,
    sagRatio: thresholds.sagRatio ?? 0.9,
    swellRatio: thresholds.swellRatio ?? 1.1,
    emiWarn: thresholds.emiWarn ?? 65,
    emiFault: thresholds.emiFault ?? 85,
    tempWarn: thresholds.tempWarn ?? 65,
    tempFault: thresholds.tempFault ?? 85
  };

  const flags = [];
  const v = Number(frame.v_rms);
  const emi = frame.emi_dbuv == null ? null : Number(frame.emi_dbuv);
  const temp = frame.temp_c == null ? null : Number(frame.temp_c);

  if (Number.isFinite(v)) {
    if (v < cfg.nominalV * cfg.sagRatio) flags.push("sag");
    if (v > cfg.nominalV * cfg.swellRatio) flags.push("swell");
  }
  if (emi != null && Number.isFinite(emi)) {
    if (emi >= cfg.emiFault) flags.push("emi_fault");
    else if (emi >= cfg.emiWarn) flags.push("emi_warn");
  }
  if (temp != null && Number.isFinite(temp)) {
    if (temp >= cfg.tempFault) flags.push("thermal_fault");
    else if (temp >= cfg.tempWarn) flags.push("thermal_warn");
  }

  const status = flags.some((f) => f.endsWith("_fault"))
    ? "fault"
    : flags.length
      ? "warn"
      : "ok";

  return { status, flags, stage: frame.stage || "unknown" };
}
