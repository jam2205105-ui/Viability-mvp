import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import analysisController from './controllers/analysisController';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/phoenix-viability', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
const analysis = new analysisController();
app.get('/api/viability-study', analysis.getViabilityStudy);
app.get('/api/economic-data', analysis.getEconomicData);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});