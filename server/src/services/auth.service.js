const bcrypt = require("bcrypt");
const prisma = require("../config/prisma");
const { generateToken } = require("../utils/jwt");

const login = async (email, password) => {
  // Find the user
  const user = await prisma.user.findUnique({
    where: {
      email,
    },
    include: {
      role: true,
      department: true,
      team: true,
      company: true,
    },
  });

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  // Check if account is active
  if (!user.isActive) {
    throw new Error("This account has been disabled.");
  }

  // Compare password
  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    throw new Error("Invalid email or password.");
  }

  // Update last login
  await prisma.user.update({
    where: {
      id: user.id,
    },
    data: {
      lastLogin: new Date(),
      failedAttempts: 0,
    },
  });

  // Generate JWT
  const token = generateToken(user);

  return {
    user: {
      id: user.id,
      employeeId: user.employeeId,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      jobTitle: user.jobTitle,
      role: user.role.name,
      department: user.department.name,
      team: user.team.name,
      company: user.company.name,
    },
    token,
  };
};

module.exports = {
  login,
};