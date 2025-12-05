const User = require('../models/User');

module.exports = {
  async list(req, res) {
    const users = await User.find().sort({ name: 1 });
    res.render('users/list', { users });
  },
  form(req, res) {
    res.render('users/form', { user: {} });
  },
  async create(req, res) {
    const { name, email, phone } = req.body;
    const u = new User({ name, email, phone });
    await u.save();
    res.redirect('/users');
  },
  async editForm(req, res) {
    const user = await User.findById(req.params.id);
    res.render('users/form', { user });
  },
  async update(req, res) {
    await User.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/users');
  },
  async remove(req, res) {
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/users');
  }
};
