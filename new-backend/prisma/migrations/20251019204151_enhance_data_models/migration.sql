/*
  Warnings:

  - You are about to alter the column `week_date` on the `ParentStock` table. The data in that column could be lost. The data in that column will be cast from `String` to `DateTime`.
  - You are about to alter the column `date_cull` on the `Placement` table. The data in that column could be lost. The data in that column will be cast from `String` to `DateTime`.
  - You are about to alter the column `date_in` on the `Placement` table. The data in that column could be lost. The data in that column will be cast from `String` to `DateTime`.
  - You are about to alter the column `date_lay` on the `Placement` table. The data in that column could be lost. The data in that column will be cast from `String` to `DateTime`.
  - You are about to alter the column `date_ready_next` on the `Placement` table. The data in that column could be lost. The data in that column will be cast from `String` to `DateTime`.
  - Made the column `capacity_ps` on table `House` required. This step will fail if there are existing NULL values in that column.
  - Made the column `house_number` on table `House` required. This step will fail if there are existing NULL values in that column.
  - Made the column `label` on table `House` required. This step will fail if there are existing NULL values in that column.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_House" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "unitId" TEXT,
    "house_number" INTEGER NOT NULL,
    "label" TEXT NOT NULL,
    "capacity_ps" INTEGER NOT NULL,
    "status" TEXT,
    CONSTRAINT "House_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "FarmUnit" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_House" ("capacity_ps", "house_number", "id", "label", "status", "unitId") SELECT "capacity_ps", "house_number", "id", "label", "status", "unitId" FROM "House";
DROP TABLE "House";
ALTER TABLE "new_House" RENAME TO "House";
CREATE UNIQUE INDEX "House_unitId_house_number_key" ON "House"("unitId", "house_number");
CREATE TABLE "new_ParentStock" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "age" INTEGER NOT NULL,
    "week_date" DATETIME NOT NULL,
    "birds" INTEGER,
    "production" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "standardWeek" INTEGER,
    CONSTRAINT "ParentStock_standardWeek_fkey" FOREIGN KEY ("standardWeek") REFERENCES "Standard" ("week") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_ParentStock" ("age", "birds", "created_at", "id", "production", "week_date") SELECT "age", "birds", "created_at", "id", "production", "week_date" FROM "ParentStock";
DROP TABLE "ParentStock";
ALTER TABLE "new_ParentStock" RENAME TO "ParentStock";
CREATE INDEX "ParentStock_week_date_idx" ON "ParentStock"("week_date");
CREATE TABLE "new_Placement" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "unitId" TEXT,
    "houseId" TEXT,
    "ps_quantity_planned" INTEGER NOT NULL,
    "ps_quantity_actual" INTEGER,
    "date_in" DATETIME NOT NULL,
    "date_lay" DATETIME,
    "date_cull" DATETIME,
    "date_ready_next" DATETIME,
    "gap_weeks" INTEGER,
    "remarks" TEXT,
    "origin" TEXT,
    "status" TEXT NOT NULL,
    "fiscal_year" TEXT NOT NULL,
    CONSTRAINT "Placement_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "FarmUnit" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Placement_houseId_fkey" FOREIGN KEY ("houseId") REFERENCES "House" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Placement" ("date_cull", "date_in", "date_lay", "date_ready_next", "fiscal_year", "gap_weeks", "houseId", "id", "origin", "ps_quantity_actual", "ps_quantity_planned", "remarks", "status", "unitId") SELECT "date_cull", "date_in", "date_lay", "date_ready_next", "fiscal_year", "gap_weeks", "houseId", "id", "origin", "ps_quantity_actual", "ps_quantity_planned", "remarks", "status", "unitId" FROM "Placement";
DROP TABLE "Placement";
ALTER TABLE "new_Placement" RENAME TO "Placement";
CREATE INDEX "Placement_date_in_idx" ON "Placement"("date_in");
CREATE INDEX "Placement_fiscal_year_idx" ON "Placement"("fiscal_year");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "Standard_week_idx" ON "Standard"("week");
