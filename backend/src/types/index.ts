export interface EconomicData {
    cipCode: string;
    socCode: string;
    averageSalary: number;
    demand: number;
    hiringTrends: HiringData[];
}

export interface HiringData {
    jobTitle: string;
    numberOfHires: number;
    hiringRate: number;
    location: string;
}

export interface ViabilityStudy {
    economicData: EconomicData[];
    overallViability: string;
    recommendations: string[];
}

export interface LaborMarketAnalysis {
    demandData: number;
    supplyData: number;
    marketTrends: string[];
}