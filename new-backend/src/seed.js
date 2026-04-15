import { prisma } from './db.js';
import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';
async function main() {
    const filePath = path.join(process.cwd(), '../data', 'weekly-data.csv');
    const file = fs.readFileSync(filePath, 'utf8');
    Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        complete: async (results) => {
            const data = results.data;
            for (const row of data) {
                await prisma.parentStock.create({
                    data: {
                        age: row.age,
                        week_date: row.week_date,
                        birds: row.birds,
                        production: row.production,
                    },
                });
            }
            console.log('Seeding completed.');
        },
    });
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map