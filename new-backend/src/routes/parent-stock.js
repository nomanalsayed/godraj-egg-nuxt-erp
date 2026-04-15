import express from 'express';
import { prisma } from '../db.js';
const router = express.Router();
// GET /parent-stock
router.get('/', async (req, res) => {
    const parentStock = await prisma.parentStock.findMany();
    res.json(parentStock);
});
// GET /parent-stock/:id
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const parentStock = await prisma.parentStock.findUnique({
        where: { id: parseInt(id) },
    });
    res.json(parentStock);
});
// POST /parent-stock
router.post('/', async (req, res) => {
    const { age, week_date, birds, production } = req.body;
    const newParentStock = await prisma.parentStock.create({
        data: {
            age,
            week_date,
            birds,
            production,
        },
    });
    res.json(newParentStock);
});
// PUT /parent-stock/:id
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { age, week_date, birds, production } = req.body;
    const updatedParentStock = await prisma.parentStock.update({
        where: { id: parseInt(id) },
        data: {
            age,
            week_date,
            birds,
            production,
        },
    });
    res.json(updatedParentStock);
});
// DELETE /parent-stock/:id
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    await prisma.parentStock.delete({
        where: { id: parseInt(id) },
    });
    res.json({ message: 'Parent stock deleted' });
});
export default router;
//# sourceMappingURL=parent-stock.js.map