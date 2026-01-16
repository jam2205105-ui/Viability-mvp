import React, { useState } from 'react';

const Filters: React.FC<{ onFilterChange: (filters: any) => void }> = ({ onFilterChange }) => {
    const [cipCode, setCipCode] = useState('');
    const [socCode, setSocCode] = useState('');
    const [salaryRange, setSalaryRange] = useState([0, 100000]);
    const [demandLevel, setDemandLevel] = useState('');

    const handleFilterChange = () => {
        onFilterChange({
            cipCode,
            socCode,
            salaryRange,
            demandLevel,
        });
    };

    return (
        <div className="filters">
            <h2>Filters</h2>
            <div>
                <label>CIP Code:</label>
                <input
                    type="text"
                    value={cipCode}
                    onChange={(e) => setCipCode(e.target.value)}
                />
            </div>
            <div>
                <label>SOC Code:</label>
                <input
                    type="text"
                    value={socCode}
                    onChange={(e) => setSocCode(e.target.value)}
                />
            </div>
            <div>
                <label>Salary Range:</label>
                <input
                    type="number"
                    value={salaryRange[0]}
                    onChange={(e) => setSalaryRange([Number(e.target.value), salaryRange[1]])}
                />
                <input
                    type="number"
                    value={salaryRange[1]}
                    onChange={(e) => setSalaryRange([salaryRange[0], Number(e.target.value)])}
                />
            </div>
            <div>
                <label>Demand Level:</label>
                <select value={demandLevel} onChange={(e) => setDemandLevel(e.target.value)}>
                    <option value="">Select</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                </select>
            </div>
            <button onClick={handleFilterChange}>Apply Filters</button>
        </div>
    );
};

export default Filters;