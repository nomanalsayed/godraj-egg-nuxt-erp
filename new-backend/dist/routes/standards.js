import express from 'express';
import { prisma } from '../db.js';
const router = express.Router();
// GET /standards
router.get('/', async (req, res) => {
    const standards = await prisma.standard.findMany();
    res.json(standards);
});
// GET /standards/:id
router.get('/:id', async (req, res) => {
    const { id } = req.params;
    const standard = await prisma.standard.findUnique({
        where: { id: parseInt(id) },
    });
    res.json(standard);
});
// POST /standards
router.post('/', async (req, res) => {
    const { week, male, female, depletion, livability, hand_wk_he, he_w_b, hhhe_cumm, avg_fem, m_house_ps, select_he, hhhe_ps1, hhhe_ps2, cumm_depl, lirm1, lirm2, lirm3 } = req.body;
    const newStandard = await prisma.standard.create({
        data: {
            week,
            male,
            female,
            depletion,
            livability,
            hand_wk_he,
            he_w_b,
            hhhe_cumm,
            avg_fem,
            m_house_ps,
            select_he,
            hhhe_ps1,
            hhhe_ps2,
            cumm_depl,
            lirm1,
            lirm2,
            lirm3,
        },
    });
    res.json(newStandard);
});
// PUT /standards/:id
router.put('/:id', async (req, res) => {
    const { id } = req.params;
    const { week, male, female, depletion, livability, hand_wk_he, he_w_b, hhhe_cumm, avg_fem, m_house_ps, select_he, hhhe_ps1, hhhe_ps2, cumm_depl, lirm1, lirm2, lirm3 } = req.body;
    const updatedStandard = await prisma.standard.update({
        where: { id: parseInt(id) },
        data: {
            week,
            male,
            female,
            depletion,
            livability,
            hand_wk_he,
            he_w_b,
            hhhe_cumm,
            avg_fem,
            m_house_ps,
            select_he,
            hhhe_ps1,
            hhhe_ps2,
            cumm_depl,
            lirm1,
            lirm2,
            lirm3,
        },
    });
    res.json(updatedStandard);
});
// DELETE /standards/:id
router.delete('/:id', async (req, res) => {
    const { id } = req.params;
    await prisma.standard.delete({
        where: { id: parseInt(id) },
    });
    res.json({ message: 'Standard deleted' });
});
export default router;
//# sourceMappingURL=standards.js.map