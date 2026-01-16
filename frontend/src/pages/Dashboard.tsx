import React, { useEffect, useState } from 'react';
import { fetchViabilityStudy, fetchEconomicData } from '../services/api';
import Map from '../components/Map';
import Charts from '../components/Charts';
import Filters from '../components/Filters';

const Dashboard: React.FC = () => {
    const [viabilityData, setViabilityData] = useState(null);
    const [economicData, setEconomicData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const viabilityResponse = await fetchViabilityStudy();
                const economicResponse = await fetchEconomicData();
                setViabilityData(viabilityResponse);
                setEconomicData(economicResponse);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div>
            <h1>Viability Study Dashboard</h1>
            <Filters />
            <Map data={viabilityData} />
            <Charts data={economicData} />
        </div>
    );
};

export default Dashboard;