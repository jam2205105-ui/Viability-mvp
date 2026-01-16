export interface EconomicData {
    cipCode: string;
    socCode: string;
    averageSalary: number;
    demand: number;
    hiringTrends: HiringData[];
}

export interface HiringData {
    year: number;
    numberOfHires: number;
    industry: string;
}

export interface ViabilityStudy {
    economicData: EconomicData[];
    overallViability: string;
    recommendations: string[];
}