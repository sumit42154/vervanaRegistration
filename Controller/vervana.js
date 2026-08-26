import { UserRegistration } from "../Models/Registration.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, schno, rollno, section, branch, mobno, whatno } =
      req.body;

    const user = await UserRegistration.findOne({ email: email });
    if (user) {
      return res.status(400).json({
        message: "User already exists",
        success: false,
      });
    }

    const newUser = await UserRegistration.create({
      name,
      email,
      schno,
      rollno,
      section,
      branch,
      mobno,
      whatno,
    });

    return res.status(201).json({
      message: "User registered successfully",
      success: true,
      user: newUser,
    });
    
  } catch (error) {
    return res.status(500).json({
      message: "Error registering user",
      error: error.message,
    });
  }
};
