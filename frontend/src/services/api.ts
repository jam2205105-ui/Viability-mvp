import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

export const fetchViabilityStudy = async (cipCode: string, socCode: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/api/viability-study`, {
            params: { cipCode, socCode }
        });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching viability study: ' + error.message);
    }
};

export const fetchEconomicData = async (cipCode: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/api/economic-data`, {
            params: { cipCode }
        });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching economic data: ' + error.message);
    }
};

export const fetchHiringTrends = async (socCode: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/api/hiring-trends`, {
            params: { socCode }
        });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching hiring trends: ' + error.message);
    }
};

export const fetchLaborMarketData = async (cipCode: string) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/api/labor-market`, {
            params: { cipCode }
        });
        return response.data;
    } catch (error) {
        throw new Error('Error fetching labor market data: ' + error.message);
    }
};