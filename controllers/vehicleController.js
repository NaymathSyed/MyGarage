const mongoose = require('mongoose');
const Vehicle = require('../models/Vehicle');

// Validate data before saving to MongoDB
function validateVehicle(body) {
  function text(value, maxLength, required = true) {
    if (typeof value !== 'string') return null;

    const cleaned = value.trim();

    if (cleaned.length > maxLength) return null;
    if (required && cleaned.length === 0) return null;

    return cleaned;
  }

  const make = text(body.make, 80);
  const model = text(body.model, 80);
  const color = text(body.color, 60);
  const modification = text(body.modification || '', 200, false);

  const year = Number(body.year);
  const cost = body.cost === '' || body.cost === undefined
    ? 0
    : Number(body.cost);

  const statuses = ['Stock', 'In Progress', 'Completed'];

  if (!make || !model || !color || modification === null) {
    return null;
  }

  if (
    !Number.isInteger(year) ||
    year < 1886 ||
    year > 2100
  ) {
    return null;
  }

  if (
    !Number.isFinite(cost) ||
    cost < 0 ||
    Math.round(cost * 100) !== cost * 100
  ) {
    return null;
  }

  if (!statuses.includes(body.status)) {
    return null;
  }

  return {
    make,
    model,
    year,
    color,
    modification: modification || 'Stock',
    cost,
    status: body.status
  };
}

// READ: Show all vehicles
exports.getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find();

    res.render('vehicles/index', {
      title: 'My Garage',
      vehicles
    });

  } catch (error) {
    console.log(error);
    res.status(500).send('Error loading vehicles');
  }
};

// CREATE: Show add form
exports.showAddForm = (req, res) => {
  res.render('vehicles/add', {
    title: 'Add Vehicle'
  });
};

// CREATE: Save vehicle
exports.addVehicle = async (req, res) => {
  try {
    const data = validateVehicle(req.body);

    if (!data) {
      return res.status(400).send('Invalid vehicle information');
    }

    const vehicle = new Vehicle(data);

    await vehicle.save();

    res.redirect('/vehicles');

  } catch (error) {
    console.log(error);
    res.status(400).send('Error adding vehicle');
  }
};

// UPDATE: Show edit form
exports.showEditForm = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).send('Invalid vehicle ID');
    }

    const vehicle = await Vehicle.findById(req.params.id);

    if (!vehicle) {
      return res.status(404).send('Vehicle not found');
    }

    res.render('vehicles/edit', {
      title: 'Edit Vehicle',
      vehicle
    });

  } catch (error) {
    console.log(error);
    res.status(500).send('Error loading vehicle');
  }
};

// UPDATE: Save changes
exports.updateVehicle = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).send('Invalid vehicle ID');
    }

    const data = validateVehicle(req.body);

    if (!data) {
      return res.status(400).send('Invalid vehicle information');
    }

    const vehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      data,
      {
        new: true,
        runValidators: true
      }
    );

    if (!vehicle) {
      return res.status(404).send('Vehicle not found');
    }

    res.redirect('/vehicles');

  } catch (error) {
    console.log(error);
    res.status(400).send('Error updating vehicle');
  }
};

// DELETE: Remove vehicle
exports.deleteVehicle = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).send('Invalid vehicle ID');
    }

    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);

    if (!vehicle) {
      return res.status(404).send('Vehicle not found');
    }

    res.redirect('/vehicles');

  } catch (error) {
    console.log(error);
    res.status(500).send('Error deleting vehicle');
  }
};