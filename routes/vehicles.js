const express = require('express');
const router = express.Router();

const vehicleController = require('../controllers/vehicleController');
const requireAdmin = require('../middleware/auth');

// Everyone can view the garage
router.get('/', vehicleController.getVehicles);

// Only admin can add vehicles
router.get('/add', requireAdmin, vehicleController.showAddForm);
router.post('/add', requireAdmin, vehicleController.addVehicle);

// Only admin can edit vehicles
router.get('/edit/:id', requireAdmin, vehicleController.showEditForm);
router.post('/edit/:id', requireAdmin, vehicleController.updateVehicle);

// Only admin can delete vehicles
router.post('/delete/:id', requireAdmin, vehicleController.deleteVehicle);

module.exports = router;