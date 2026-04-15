import express from 'express';
import { prisma } from '../db.js';
const router = express.Router();
// GET /houses
router.get('/', async (req, res) => {
    const houses = await prisma.house.findMany();
    res.json(houses);
});
// GET /houses/:id
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const house = await prisma.house.findUnique({
        where: { id },
    });
    res.json(house);
});
// POST /houses
router.post('/', async (req, res) => {
    const { unitId, house_number, label, capacity_ps, status } = req.body;
    const newHouse = await prisma.house.create({
        data: {
            unitId,
            house_number,
            label,
            capacity_ps,
            status,
        },
    });
    res.json(newHouse);
});
// PUT /houses/:id
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { unitId, house_number, label, capacity_ps, status } = req.body;
    const updatedHouse = await prisma.house.update({
        where: { id },
        data: {
            unitId,
            house_number,
            label,
            capacity_ps,
            status,
        },
    });
    res.json(updatedHouse);
});
// DELETE /houses/:id
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    await prisma.house.delete({
        where: { id },
    });
    res.json({ message: 'House deleted' });
});
export default router;
//# sourceMappingURL=houses.js.map