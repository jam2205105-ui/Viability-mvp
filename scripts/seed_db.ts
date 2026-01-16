import { PrismaClient } from '@prisma/client';
import { EconomicData, HiringData } from '../backend/src/models/index';

const prisma = new PrismaClient();

async function seedDatabase() {
    // Seed Economic Data
    const economicData = [
        { cipCode: '12345', averageSalary: 60000, demand: 150 },
        { cipCode: '67890', averageSalary: 75000, demand: 200 },
    ];

    for (const data of economicData) {
        await prisma.economicData.create({
            data: {
                cipCode: data.cipCode,
                averageSalary: data.averageSalary,
                demand: data.demand,
            },
        });
    }

    // Seed Hiring Data
    const hiringData = [
        { socCode: '98765', hiringTrends: 'Increasing', jobOpenings: 50 },
        { socCode: '54321', hiringTrends: 'Stable', jobOpenings: 30 },
    ];

    for (const data of hiringData) {
        await prisma.hiringData.create({
            data: {
                socCode: data.socCode,
                hiringTrends: data.hiringTrends,
                jobOpenings: data.jobOpenings,
            },
        });
    }

    console.log('Database seeded successfully!');
}

seedDatabase()
    .catch(e => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });