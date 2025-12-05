const Reservation = require('../models/Reservation');
const User = require('../models/User');

module.exports = {
  async list(req, res) {
    const { q, user, date } = req.query;
    const filter = {};
    if (user) filter.user = user;
    if (date) {
      const d = new Date(date);
      const next = new Date(d); next.setDate(d.getDate()+1);
      filter.start = { $lt: next };
      filter.end = { $gt: d };
    }
    if (q) filter.notes = { $regex: q, $options: 'i' };

    const reservations = await Reservation.find(filter).populate('user').sort({ start: 1 });
    res.render('reservations/list', { reservations });
  },

  async createForm(req, res) {
    const users = await User.find();
    res.render('reservations/create', { users, error: null, data: {} });
  },

  async create(req, res) {
    try {
      const { user, start, end, notes } = req.body;
      const s = new Date(start);
      const e = new Date(end);
      if (e <= s) throw new Error('La fecha de fin debe ser posterior a la de inicio');
      const r = new Reservation({ user, start: s, end: e, notes });
      await r.save();
      res.redirect('/reservations');
    } catch (err) {
      res.status(400).send(err.message);
    }
  },

  async editForm(req, res) {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) return res.status(404).send('No encontrado');
    const users = await User.find();
    res.render('reservations/edit', { reservation, users, error: null });
  },

  async update(req, res) {
    try {
      const { start, end, user, notes } = req.body;
      const s = new Date(start), e = new Date(end);
      if (e <= s) throw new Error('Fechas inválidas');
      await Reservation.findByIdAndUpdate(req.params.id, { start: s, end: e, user, notes });
      res.redirect('/reservations');
    } catch (err) {
      res.status(400).send(err.message);
    }
  },

  async remove(req, res) {
    await Reservation.findByIdAndDelete(req.params.id);
    res.redirect('/reservations');
  },

  async apiSearch(req, res) {
    const { userId } = req.params;
    const reservations = await Reservation.find({ user: userId });
    res.json(reservations);
  }
};
