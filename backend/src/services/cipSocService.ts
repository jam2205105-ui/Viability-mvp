import axios from 'axios';

export class CipSocService {
    private baseUrl: string;

    constructor() {
        this.baseUrl = 'https://api.example.com'; // Replace with the actual API endpoint
    }

    public async fetchCIPData(cipCode: string): Promise<any> {
        try {
            const response = await axios.get(`${this.baseUrl}/cip/${cipCode}`);
            return response.data;
        } catch (error) {
            throw new Error(`Error fetching CIP data: ${error.message}`);
        }
    }

    public async fetchSOCData(socCode: string): Promise<any> {
        try {
            const response = await axios.get(`${this.baseUrl}/soc/${socCode}`);
            return response.data;
        } catch (error) {
            throw new Error(`Error fetching SOC data: ${error.message}`);
        }
    }
}