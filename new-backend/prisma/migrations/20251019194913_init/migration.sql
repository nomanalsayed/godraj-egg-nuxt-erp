-- CreateTable
CREATE TABLE "FarmUnit" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "status" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "House" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "unitId" TEXT,
    "house_number" INTEGER,
    "label" TEXT,
    "capacity_ps" INTEGER,
    "status" TEXT,
    CONSTRAINT "House_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "FarmUnit" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Placement" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "unitId" TEXT,
    "houseId" TEXT,
    "ps_quantity_planned" INTEGER NOT NULL,
    "ps_quantity_actual" INTEGER,
    "date_in" TEXT NOT NULL,
    "date_lay" TEXT,
    "date_cull" TEXT,
    "date_ready_next" TEXT,
    "gap_weeks" INTEGER,
    "remarks" TEXT,
    "origin" TEXT,
    "status" TEXT NOT NULL,
    "fiscal_year" TEXT NOT NULL,
    CONSTRAINT "Placement_unitId_fkey" FOREIGN KEY ("unitId") REFERENCES "FarmUnit" ("id") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "Placement_houseId_fkey" FOREIGN KEY ("houseId") REFERENCES "House" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Standard" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "week" INTEGER NOT NULL,
    "male" REAL,
    "female" REAL,
    "depletion" REAL,
    "livability" REAL,
    "hand_wk_he" REAL,
    "he_w_b" REAL,
    "hhhe_cumm" REAL,
    "avg_fem" REAL,
    "m_house_ps" REAL,
    "select_he" REAL,
    "hhhe_ps1" REAL,
    "hhhe_ps2" REAL,
    "cumm_depl" REAL,
    "lirm1" REAL,
    "lirm2" REAL,
    "lirm3" REAL
);

-- CreateTable
CREATE TABLE "ParentStock" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "age" INTEGER NOT NULL,
    "week_date" TEXT NOT NULL,
    "birds" INTEGER,
    "production" INTEGER,
    "created_at" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "FarmUnit_name_key" ON "FarmUnit"("name");

-- CreateIndex
CREATE UNIQUE INDEX "Standard_week_key" ON "Standard"("week");
