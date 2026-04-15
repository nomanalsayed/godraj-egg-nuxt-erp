import express from 'express';
import { prisma } from '../db.js';
const router = express.Router();
// GET /farm-units
router.get('/', async (req, res) => {
    const units = await prisma.farmUnit.findMany();
    res.json(units);
});
// GET /farm-units/:id
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const unit = await prisma.farmUnit.findUnique({
        where: { id },
    });
    res.json(unit);
});
// POST /farm-units
router.post('/', async (req, res) => {
    const { name, status } = req.body;
    const newUnit = await prisma.farmUnit.create({
        data: {
            name,
            status,
        },
    });
    res.json(newUnit);
});
// PUT /farm-units/:id
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { name, status } = req.body;
    const updatedUnit = await prisma.farmUnit.update({
        where: { id },
        data: {
            name,
            status,
        },
    });
    res.json(updatedUnit);
});
// DELETE /farm-units/:id
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    await prisma.farmUnit.delete({
        where: { id },
    });
    res.json({ message: 'Farm unit deleted' });
});
export default router;
//# sourceMappingURL=farm-units.js.map