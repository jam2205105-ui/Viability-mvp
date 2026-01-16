import axios from 'axios';

export class LaborMarketService {
    private apiUrl: string;

    constructor(apiUrl: string) {
        this.apiUrl = apiUrl;
    }

    public async analyzeLaborMarket(cipCode: string, socCode: string): Promise<any> {
        try {
            const demandData = await this.getDemandData(cipCode, socCode);
            const salaryData = await this.getSalaryData(cipCode, socCode);
            return {
                demandData,
                salaryData,
            };
        } catch (error) {
            throw new Error(`Error analyzing labor market: ${error.message}`);
        }
    }

    private async getDemandData(cipCode: string, socCode: string): Promise<any> {
        const response = await axios.get(`${this.apiUrl}/demand?cip=${cipCode}&soc=${socCode}`);
        return response.data;
    }

    private async getSalaryData(cipCode: string, socCode: string): Promise<any> {
        const response = await axios.get(`${this.apiUrl}/salary?cip=${cipCode}&soc=${socCode}`);
        return response.data;
    }
}