export interface EconomicData {
    cipCode: string;
    socCode: string;
    averageSalary: number;
    demand: number;
    hiringTrends: HiringTrend[];
}

export interface HiringTrend {
    year: number;
    numberOfHires: number;
}

export interface ViabilityStudy {
    economicData: EconomicData[];
    overallViability: string;
}

export interface FilterCriteria {
    cipCodes?: string[];
    socCodes?: string[];
    salaryRange?: [number, number];
    demandRange?: [number, number];
}