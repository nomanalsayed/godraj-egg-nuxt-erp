import express from 'express';
import { prisma } from '../db.js';
const router = express.Router();
// GET /placements
router.get('/', async (req, res) => {
    const placements = await prisma.placement.findMany();
    res.json(placements);
});
// GET /placements/:id
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const placement = await prisma.placement.findUnique({
        where: { id },
    });
    res.json(placement);
});
// POST /placements
router.post('/', async (req, res) => {
    const { unitId, houseId, ps_quantity_planned, ps_quantity_actual, date_in, date_lay, date_cull, date_ready_next, gap_weeks, remarks, origin, status, fiscal_year } = req.body;
    const newPlacement = await prisma.placement.create({
        data: {
            unitId,
            houseId,
            ps_quantity_planned,
            ps_quantity_actual,
            date_in,
            date_lay,
            date_cull,
            date_ready_next,
            gap_weeks,
            remarks,
            origin,
            status,
            fiscal_year,
        },
    });
    res.json(newPlacement);
});
// PUT /placements/:id
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { unitId, houseId, ps_quantity_planned, ps_quantity_actual, date_in, date_lay, date_cull, date_ready_next, gap_weeks, remarks, origin, status, fiscal_year } = req.body;
    const updatedPlacement = await prisma.placement.update({
        where: { id },
        data: {
            unitId,
            houseId,
            ps_quantity_planned,
            ps_quantity_actual,
            date_in,
            date_lay,
            date_cull,
            date_ready_next,
            gap_weeks,
            remarks,
            origin,
            status,
            fiscal_year,
        },
    });
    res.json(updatedPlacement);
});
// DELETE /placements/:id
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    await prisma.placement.delete({
        where: { id },
    });
    res.json({ message: 'Placement deleted' });
});
export default router;
//# sourceMappingURL=placements.js.map