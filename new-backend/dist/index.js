import express from 'express';
import farmUnitsRouter from './routes/farm-units.js';
import housesRouter from './routes/houses.js';
import placementsRouter from './routes/placements.js';
import standardsRouter from './routes/standards.js';
import parentStockRouter from './routes/parent-stock.js';
const app = express();
const port = 3001;
app.use(express.json());
app.use('/farm-units', farmUnitsRouter);
app.use('/houses', housesRouter);
app.use('/placements', placementsRouter);
app.use('/standards', standardsRouter);
app.use('/parent-stock', parentStockRouter);
app.get('/', (req, res) => {
    res.send('Hello from the new backend!');
});
app.listen(port, () => {
    console.log(`Backend server is running on http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map