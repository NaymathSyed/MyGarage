const mongoose = require('mongoose');

// Defines the information stored for each vehicle.
const vehicleSchema = new mongoose.Schema({
  make: {
    type: String,
    required: true
  },
  model: {
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  color: {
    type: String,
    required: true
  },
  modification: {
    type: String,
    default: 'Stock'
  },
  cost: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    default: 'Stock'
  }
});

module.exports = mongoose.model('Vehicle', vehicleSchema);