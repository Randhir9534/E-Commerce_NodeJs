const User = require('../models/User');
const Role = require('../models/Role');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const jwt=require('jsonwebtoken')
const sendConfirmationEmail = require('../helper/emailService');

class UserController {
  async addUser(req, res) {
        try {
            const role=await Role.create(req.body)
            const { name, email } = req.body;

            // Find the role
            const roleData = await Role.findOne({ role });
            // if (!roleData) return res.status(400).json({ message: 'Invalid role' });
            
            // Generate password
            const password = crypto.randomBytes(4).toString('hex');
            const hashedPassword = await bcrypt.hash(password, 10);
            
            // Create user
            const user = new User({
                name,
                email,
                password: hashedPassword,
                role: role._id
            });

            await user.save();

            // Send confirmation email
            await sendConfirmationEmail(email, password);

            res.status(201).json({ message: 'User created and email sent', user });
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }

  async login(req, res) {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Incorrect password' });

    // if (!user.isVerified) return res.status(401).json({ message: 'Email not verified' });

    const roleData = await Role.findById(user.role); // Assuming user.role is ObjectId

    const token = jwt.sign(
      { id: user._id, role: roleData?.role },
      process.env.JWT_SECRET_KEY,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: "Login successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: roleData?.role
      },
      token: token,
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
}

  async updateUser(req, res) {
    try {
      const userId = req.params.id;
      await User.findByIdAndUpdate(userId, req.body);
      res.status(200).json({ message: 'User updated' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async toggleUserStatus(req, res) {
    try {
      const userId = req.params.id;
      const user = await User.findById(userId);
      user.isActive = !user.isActive;
      await user.save();
      res.status(200).json({ message: 'User status updated' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteUser(req, res) {
    try {
      const userId = req.params.id;
      await User.findByIdAndDelete(userId);
      res.status(200).json({ message: 'User deleted' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new UserController();
