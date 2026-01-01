const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


/* ===== Users of inventrox ===== */
exports.usersListService = async (currentUser) => {
  // Check if current user is admin
  if (!currentUser?.isAdmin) {
    throw new Error("Unauthorized: Only admins can access the users list");
  }

  // Fetch all users with business and package → role populated
  const users = await User.find()
    .populate("business_id")
    .populate({
      path: "package_id",
      populate: {
        path: "role_id",
        model: "Role",
      },
    });

  return users;
};

/* ===== SIGNUP ===== */
exports.signupService = async (data) => {
  const { name, email, password } = data;

  const exists = await User.findOne({ email });
  if (exists) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  return user;
};

/* ===== LOGIN ===== */
exports.loginService = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("Invalid credentials");

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid credentials");
  const token = jwt.sign(
    {
      id: user._id,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

  return {
    token,
    user: {
      name: user.name,
      email: user.email,
    },
  };
};
