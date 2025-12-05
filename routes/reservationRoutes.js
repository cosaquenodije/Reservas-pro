const express = require('express');
const router = express.Router();
const controller = require('../controllers/reservationController');

router.get('/', controller.list);
router.get('/create', controller.createForm);
router.post('/', controller.create);
router.get('/:id/edit', controller.editForm);
router.put('/:id', controller.update);
router.delete('/:id', controller.remove);

router.get('/api/user/:userId', controller.apiSearch);

module.exports = router;
