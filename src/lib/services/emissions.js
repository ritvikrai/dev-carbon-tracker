// Carbon emission factors for various development activities
// Sources: Green Web Foundation, Cloud Carbon Footprint

export const EMISSION_FACTORS = {
  // Cloud compute (kg CO2e per hour)
  compute: {
    aws: {
      't3.micro': 0.0025,
      't3.small': 0.005,
      't3.medium': 0.01,
      'm5.large': 0.02,
      'm5.xlarge': 0.04,
      'c5.large': 0.025,
      'c5.xlarge': 0.05,
    },
    gcp: {
      'e2-micro': 0.002,
      'e2-small': 0.004,
      'n1-standard-1': 0.015,
      'n1-standard-2': 0.03,
    },
    azure: {
      'B1s': 0.003,
      'B2s': 0.006,
      'D2s_v3': 0.02,
    },
  },
  
  // Storage (kg CO2e per GB per month)
  storage: {
    ssd: 0.0012,
    hdd: 0.0003,
    s3: 0.0008,
    cloudStorage: 0.0007,
  },
  
  // Network transfer (kg CO2e per GB)
  network: {
    sameRegion: 0.001,
    crossRegion: 0.01,
    internet: 0.02,
  },
  
  // CI/CD (kg CO2e per minute)
  cicd: {
    github_actions: 0.0005,
    gitlab_ci: 0.0005,
    jenkins: 0.001,
    circleci: 0.0006,
  },
  
  // Development activities (kg CO2e per hour)
  development: {
    laptop: 0.02,
    desktop: 0.05,
    external_monitor: 0.015,
    build_local: 0.03,
    ide_running: 0.01,
  },
};

export const EQUIVALENTS = {
  carMile: 0.404, // kg CO2e per mile
  treeDayAbsorption: 0.06, // kg CO2 a tree absorbs per day
  phoneCharge: 0.008, // kg CO2e per charge
  googleSearch: 0.0002, // kg CO2e per search
};

export function calculateEquivalents(kgCO2) {
  return {
    carMiles: (kgCO2 / EQUIVALENTS.carMile).toFixed(1),
    treeHours: (kgCO2 / EQUIVALENTS.treeDayAbsorption * 24).toFixed(0),
    phoneCharges: Math.round(kgCO2 / EQUIVALENTS.phoneCharge),
    googleSearches: Math.round(kgCO2 / EQUIVALENTS.googleSearch),
  };
}

export function getRegionMultiplier(region) {
  // Grid carbon intensity varies by region
  const multipliers = {
    'us-east-1': 1.0,
    'us-west-2': 0.8, // More renewable energy
    'eu-west-1': 0.7, // Ireland - lots of wind
    'eu-north-1': 0.3, // Sweden - mostly hydro
    'ap-southeast-1': 1.3, // Singapore - higher grid intensity
  };
  return multipliers[region] || 1.0;
}
