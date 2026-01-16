import React from 'react';
import { Line } from 'react-chartjs-2';

const Charts: React.FC<{ economicData: any; hiringData: any }> = ({ economicData, hiringData }) => {
    const economicChartData = {
        labels: economicData.map((data: any) => data.year),
        datasets: [
            {
                label: 'Economic Growth',
                data: economicData.map((data: any) => data.growth),
                borderColor: 'rgba(75,192,192,1)',
                backgroundColor: 'rgba(75,192,192,0.2)',
                fill: true,
            },
        ],
    };

    const hiringChartData = {
        labels: hiringData.map((data: any) => data.year),
        datasets: [
            {
                label: 'Hiring Trends',
                data: hiringData.map((data: any) => data.hires),
                borderColor: 'rgba(255,99,132,1)',
                backgroundColor: 'rgba(255,99,132,0.2)',
                fill: true,
            },
        ],
    };

    return (
        <div>
            <h2>Economic Growth Chart</h2>
            <Line data={economicChartData} />
            <h2>Hiring Trends Chart</h2>
            <Line data={hiringChartData} />
        </div>
    );
};

export default Charts;