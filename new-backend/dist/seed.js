import { prisma } from './db.js';
import fs from 'fs';
import path from 'path';
async function main() {
    const filePath = path.join(process.cwd(), '../data', 'weekly-data.csv');
    const file = fs.readFileSync(filePath, 'utf8');
    const lines = file.split('\r\n');
    let layPsLineIndex = -1;
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line && line.includes(',LAY PS')) {
            layPsLineIndex = i;
            break;
        }
    }
    if (layPsLineIndex === -1) {
        console.error('Could not find LAY PS line in the CSV file.');
        return;
    }
    const headerLine = lines[layPsLineIndex - 1];
    if (!headerLine) {
        console.error('Could not find header line.');
        return;
    }
    const headers = headerLine.split(',').slice(2);
    const dataLines = lines.slice(layPsLineIndex + 1, layPsLineIndex + 66);
    for (const line of dataLines) {
        const values = line.split(',');
        const ageString = values[1];
        if (!ageString) {
            continue;
        }
        const age = parseInt(ageString);
        for (let i = 2; i < values.length; i++) {
            const birdsString = values[i];
            if (!birdsString) {
                continue;
            }
            const birds = parseInt(birdsString);
            if (!isNaN(birds) && birds > 0) {
                const week_date_string = headers[i - 2];
                if (!week_date_string) {
                    continue;
                }
                const week_date = new Date(week_date_string).toISOString();
                if (!week_date) {
                    continue;
                }
                await prisma.parentStock.create({
                    data: {
                        age,
                        week_date,
                        birds,
                        production: 0,
                    },
                });
            }
        }
    }
    console.log('Seeding completed.');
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