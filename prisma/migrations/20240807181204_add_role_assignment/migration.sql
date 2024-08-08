-- CreateTable
CREATE TABLE "RoleAssignment" (
    "id" SERIAL NOT NULL,
    "role" TEXT NOT NULL,
    "isAssigned" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "RoleAssignment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "RoleAssignment_role_key" ON "RoleAssignment"("role");
