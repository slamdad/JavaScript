// Cargo Manifest Validator
// ---------------------------------------------------------------
// normalizeUnits
// Returns a NEW manifest with the weight in kilograms.
// The original manifest is never changed.
// ---------------------------------------------------------------
function normalizeUnits(manifest) {
  // Pounds: convert to kg (1 lb = 0.45 kg) and update the unit
  if (manifest.unit === "lb") {
    return {
      ...manifest,                    // copy every property
      weight: manifest.weight * 0.45, // overwrite weight
      unit: "kg"                      // overwrite unit
    };
  }

  // Already in kg: return an unchanged copy
  return { ...manifest };
}

// ---------------------------------------------------------------
// validateManifest
// Returns a "report" object listing only the problems:
//   - property not there  -> "Missing"
//   - property breaks rule -> "Invalid"
// An empty object {} means the manifest is valid.
// ---------------------------------------------------------------
function validateManifest(manifest) {
  const report = {}; // new object, so the original is never touched

  // containerId: must be a whole number greater than 0
  if (manifest.containerId === undefined) {
    report.containerId = "Missing";
  } else if (!Number.isInteger(manifest.containerId) || manifest.containerId <= 0) {
    report.containerId = "Invalid";
  }

  // destination: must be a non-empty string after trimming
  // (typeof runs first so .trim() is never called on a non-string)
  if (manifest.destination === undefined) {
    report.destination = "Missing";
  } else if (typeof manifest.destination !== "string" || manifest.destination.trim() === "") {
    report.destination = "Invalid";
  }

  // weight: must be a real number greater than 0
  if (manifest.weight === undefined) {
    report.weight = "Missing";
  } else if (
    typeof manifest.weight !== "number" ||
    !Number.isFinite(manifest.weight) ||
    manifest.weight <= 0
  ) {
    report.weight = "Invalid";
  }

  // unit: must be exactly "kg" or "lb"
  // (invalid when it is neither, so && is used)
  if (manifest.unit === undefined) {
    report.unit = "Missing";
  } else if (manifest.unit !== "kg" && manifest.unit !== "lb") {
    report.unit = "Invalid";
  }

  // hazmat: must be a boolean (true or false)
  if (manifest.hazmat === undefined) {
    report.hazmat = "Missing";
  } else if (typeof manifest.hazmat !== "boolean") {
    report.hazmat = "Invalid";
  }

  return report;
}

// ---------------------------------------------------------------
// processManifest
// Validates a manifest, then logs the result:
//   valid   -> success message + total weight in kg
//   invalid -> error message + the report of problems
// ---------------------------------------------------------------
function processManifest(manifest) {
  const report = validateManifest(manifest);

  // Zero keys in the report means no problems, so it is valid
  if (Object.keys(report).length === 0) {
    const normalized = normalizeUnits(manifest); // weight now in kg
    console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${normalized.weight} kg`);
  } else {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(report);
  }
}