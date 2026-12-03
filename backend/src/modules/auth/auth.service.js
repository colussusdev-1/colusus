import bcrypt from "bcrypt";
import User from "../users/user.model.js";

const register = async (data) => {
  const email = String(data.email || "")
    .trim()
    .toLowerCase();

  const existingUser = await User.findOne({
    email,
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);

  const user = await User.create({
    name: data.name,
    email,
    password: hashedPassword,
    role: data.role || "CLIENT",
  });

  return user;
};

const login = async (email, password) => {
  const normalizedEmail = String(email || "")
    .trim()
    .toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
  });

  if (!user) {
    throw new Error("Invalid credentials");
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    throw new Error("Invalid credentials");
  }

  return user;
};

const checkEmail = async (email) => {
  const normalizedEmail = String(email || "")
    .trim()
    .toLowerCase();

  if (
    !normalizedEmail ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
  ) {
    const error = new Error("A valid email address is required");
    error.statusCode = 400;
    throw error;
  }

  const existingUser = await User.exists({
    email: normalizedEmail,
  });

  return {
    exists: Boolean(existingUser),
  };
};

/*
|--------------------------------------------------------------------------
| CHANGE PASSWORD
|--------------------------------------------------------------------------
| Updates the password of the authenticated user.
|--------------------------------------------------------------------------
*/

const changePassword = async (
  userId,
  currentPassword,
  newPassword,
  confirmPassword,
) => {
  if (!currentPassword || !newPassword || !confirmPassword) {
    const error = new Error("All password fields are required");
    error.statusCode = 400;
    throw error;
  }

  if (typeof newPassword !== "string" || newPassword.length < 8) {
    const error = new Error(
      "Your new password must contain at least 8 characters",
    );

    error.statusCode = 400;
    throw error;
  }

  if (newPassword.length > 128) {
    const error = new Error("Password cannot exceed 128 characters");
    error.statusCode = 400;
    throw error;
  }

  if (newPassword !== confirmPassword) {
    const error = new Error("New password and confirmation do not match");
    error.statusCode = 400;
    throw error;
  }

  if (currentPassword === newPassword) {
    const error = new Error(
      "Your new password must be different from your current password",
    );

    error.statusCode = 400;
    throw error;
  }

  const user = await User.findById(userId).select("+password");

  if (!user) {
    const error = new Error("User account not found");
    error.statusCode = 404;
    throw error;
  }

  if (!user.isActive) {
    const error = new Error("This account is currently inactive");
    error.statusCode = 403;
    throw error;
  }

  const passwordMatch = await bcrypt.compare(
    currentPassword,
    user.password,
  );

  if (!passwordMatch) {
    const error = new Error("Your current password is incorrect");
    error.statusCode = 400;
    throw error;
  }

  user.password = await bcrypt.hash(newPassword, 12);

  await user.save();

  return {
    success: true,
  };
};

export default {
  register,
  login,
  checkEmail,
  changePassword,
};