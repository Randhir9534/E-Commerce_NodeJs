const mongoose = require('mongoose');

const roleSchema = new mongoose.Schema({
  role: { type: String, enum: ['Super Admin', 'Admin', 'User'], required: true }
});

module.exports = mongoose.model('Role', roleSchema);
