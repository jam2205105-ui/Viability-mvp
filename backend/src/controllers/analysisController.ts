import { Request, Response } from 'express';
import { CipSocService } from '../services/cipSocService';
import { LaborMarketService } from '../services/laborMarketService';
import { HiringService } from '../services/hiringService';

export class AnalysisController {
    private cipSocService: CipSocService;
    private laborMarketService: LaborMarketService;
    private hiringService: HiringService;

    constructor() {
        this.cipSocService = new CipSocService();
        this.laborMarketService = new LaborMarketService();
        this.hiringService = new HiringService();
    }

    public async getViabilityStudy(req: Request, res: Response): Promise<void> {
        try {
            const { cipCode, socCode } = req.query;
            const cipData = await this.cipSocService.fetchCIPData(cipCode as string);
            const socData = await this.cipSocService.fetchSOCData(socCode as string);
            const demandData = await this.laborMarketService.getDemandData(socCode as string);
            const hiringTrends = await this.hiringService.getHiringTrends(socCode as string);

            const viabilityStudy = {
                cipData,
                socData,
                demandData,
                hiringTrends
            };

            res.status(200).json(viabilityStudy);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving viability study', error });
        }
    }

    public async getEconomicData(req: Request, res: Response): Promise<void> {
        try {
            const economicData = await this.laborMarketService.analyzeLaborMarket();
            res.status(200).json(economicData);
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving economic data', error });
        }
    }
}