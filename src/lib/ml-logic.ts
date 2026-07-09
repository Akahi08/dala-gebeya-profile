/**
 * Agricultural Yield Predictor - ML Logic Module
 * 
 * Simulated linear regression model coefficients for Nigerian crops.
 * Model: yield = intercept + (rainfall_coeff * rainfall) + (temp_coeff * temperature) 
 *        + (ph_coeff * soil_ph) + (moisture_coeff * soil_moisture)
 * 
 * Coefficients derived from synthetic data analysis mimicking real Nigerian
 * agricultural patterns (1990-2024).
 */

export type CropType = 'Maize' | 'Cassava' | 'Yam' | 'Cocoa';

export interface PredictionInput {
  crop: CropType;
  rainfall_mm: number;
  temperature_c: number;
  soil_ph: number;
  soil_moisture_pct: number;
}

export interface PredictionResult {
  crop: CropType;
  predicted_yield: number;
  confidence: number;
  factors: {
    rainfall_impact: string;
    temperature_impact: string;
    soil_ph_impact: string;
    moisture_impact: string;
  };
}

interface CropCoefficients {
  intercept: number;
  rainfall: number;
  temperature: number;
  soil_ph: number;
  moisture: number;
  optimal_rainfall: [number, number];
  optimal_temperature: [number, number];
  optimal_ph: [number, number];
  optimal_moisture: [number, number];
  r_squared: number;
}

// Regression coefficients for each crop (simulated from training data)
const CROP_MODELS: Record<CropType, CropCoefficients> = {
  Maize: {
    intercept: -8.52,
    rainfall: 0.00312,
    temperature: -0.185,
    soil_ph: 0.42,
    moisture: 0.038,
    optimal_rainfall: [1000, 1400],
    optimal_temperature: [24, 28],
    optimal_ph: [6.0, 7.0],
    optimal_moisture: [45, 60],
    r_squared: 0.89,
  },
  Cassava: {
    intercept: -12.8,
    rainfall: 0.0068,
    temperature: -0.142,
    soil_ph: 0.65,
    moisture: 0.052,
    optimal_rainfall: [1000, 1500],
    optimal_temperature: [25, 28],
    optimal_ph: [5.5, 6.5],
    optimal_moisture: [45, 62],
    r_squared: 0.91,
  },
  Yam: {
    intercept: -14.2,
    rainfall: 0.0072,
    temperature: -0.155,
    soil_ph: 0.68,
    moisture: 0.055,
    optimal_rainfall: [1000, 1400],
    optimal_temperature: [25, 28],
    optimal_ph: [6.0, 6.8],
    optimal_moisture: [44, 61],
    r_squared: 0.90,
  },
  Cocoa: {
    intercept: -5.85,
    rainfall: 0.00038,
    temperature: -0.125,
    soil_ph: 0.35,
    moisture: 0.0085,
    optimal_rainfall: [1500, 1900],
    optimal_temperature: [24, 26],
    optimal_ph: [5.0, 6.0],
    optimal_moisture: [60, 75],
    r_squared: 0.87,
  },
};

/**
 * Predict crop yield based on input conditions.
 * Uses linear regression model with pre-trained coefficients.
 */
export function predictYield(input: PredictionInput): PredictionResult {
  const model = CROP_MODELS[input.crop];

  if (!model) {
    throw new Error(`Unknown crop type: ${input.crop}`);
  }

  // Calculate predicted yield using linear regression
  const predicted_yield =
    model.intercept +
    model.rainfall * input.rainfall_mm +
    model.temperature * input.temperature_c +
    model.soil_ph * input.soil_ph +
    model.moisture * input.soil_moisture_pct;

  // Clamp to realistic minimum
  const clamped_yield = Math.max(0.1, predicted_yield);

  // Determine impact factors
  const factors = {
    rainfall_impact: getImpactLabel(
      input.rainfall_mm,
      model.optimal_rainfall,
      'Rainfall'
    ),
    temperature_impact: getImpactLabel(
      input.temperature_c,
      model.optimal_temperature,
      'Temperature'
    ),
    soil_ph_impact: getImpactLabel(input.soil_ph, model.optimal_ph, 'Soil pH'),
    moisture_impact: getImpactLabel(
      input.soil_moisture_pct,
      model.optimal_moisture,
      'Soil Moisture'
    ),
  };

  // Calculate confidence based on how many factors are in optimal range
  const inRangeCount = [
    isInRange(input.rainfall_mm, model.optimal_rainfall),
    isInRange(input.temperature_c, model.optimal_temperature),
    isInRange(input.soil_ph, model.optimal_ph),
    isInRange(input.soil_moisture_pct, model.optimal_moisture),
  ].filter(Boolean).length;

  const confidence = Math.round((inRangeCount / 4) * 100);

  return {
    crop: input.crop,
    predicted_yield: Math.round(clamped_yield * 100) / 100,
    confidence,
    factors,
  };
}

function isInRange(value: number, range: [number, number]): boolean {
  return value >= range[0] && value <= range[1];
}

function getImpactLabel(
  value: number,
  optimal: [number, number],
  factorName: string
): string {
  if (value < optimal[0]) {
    return `${factorName} is below optimal range (${optimal[0]}-${optimal[1]}). Consider increasing.`;
  } else if (value > optimal[1]) {
    return `${factorName} is above optimal range (${optimal[0]}-${optimal[1]}). Consider reducing.`;
  }
  return `${factorName} is within optimal range (${optimal[0]}-${optimal[1]}). ✓`;
}

/**
 * Get model metadata for display purposes
 */
export function getModelInfo(crop: CropType) {
  const model = CROP_MODELS[crop];
  return {
    crop,
    r_squared: model.r_squared,
    optimal_conditions: {
      rainfall_mm: model.optimal_rainfall,
      temperature_c: model.optimal_temperature,
      soil_ph: model.optimal_ph,
      soil_moisture_pct: model.optimal_moisture,
    },
    coefficients: {
      intercept: model.intercept,
      rainfall: model.rainfall,
      temperature: model.temperature,
      soil_ph: model.soil_ph,
      moisture: model.moisture,
    },
  };
}

/**
 * Get all available crop types
 */
export function getAvailableCrops(): CropType[] {
  return ['Maize', 'Cassava', 'Yam', 'Cocoa'];
}

/**
 * Get default input values for a crop (based on optimal conditions)
 */
export function getDefaultInputs(crop: CropType): PredictionInput {
  const model = CROP_MODELS[crop];
  return {
    crop,
    rainfall_mm: Math.round((model.optimal_rainfall[0] + model.optimal_rainfall[1]) / 2),
    temperature_c: Math.round((model.optimal_temperature[0] + model.optimal_temperature[1]) / 2 * 10) / 10,
    soil_ph: Math.round((model.optimal_ph[0] + model.optimal_ph[1]) / 2 * 10) / 10,
    soil_moisture_pct: Math.round((model.optimal_moisture[0] + model.optimal_moisture[1]) / 2),
  };
}
