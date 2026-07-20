const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Company
  const company = await prisma.company.create({
    data: {
      name: "Jabalazer Company",
      code: "JBC",
    },
  });

  // Roles
  const adminRole = await prisma.role.create({
    data: {
      name: "Admin",
      description: "System Administrator",
    },
  });

  const managerRole = await prisma.role.create({
    data: {
      name: "IT Manager",
    },
  });

  const technicianRole = await prisma.role.create({
    data: {
      name: "Technician",
    },
  });

  const employeeRole = await prisma.role.create({
    data: {
      name: "Employee",
    },
  });

  // Department
  const itDepartment = await prisma.department.create({
    data: {
      name: "Information Technology",
      companyId: company.id,
    },
  });

  // Team
  const serviceDesk = await prisma.team.create({
    data: {
      name: "Service Desk",
      departmentId: itDepartment.id,
    },
  });

  // Admin User
  const hashedPassword = await bcrypt.hash("admin123", 10);

  await prisma.user.create({
    data: {
      employeeId: "EMP0001",
      firstName: "Jab",
      lastName: "Lazer",
      email: "admin@jabalazer.com",
      password: hashedPassword,
      jobTitle: "System Administrator",
      companyId: company.id,
      departmentId: itDepartment.id,
      teamId: serviceDesk.id,
      roleId: adminRole.id,
    },
  });

  console.log("✅ Database seeded successfully!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });