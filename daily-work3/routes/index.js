const router = require('express').Router();
const Phone = require('../models/Phone');

// 1) list all phones
router.get('/', async (req, res, next) => {
  try {
    const phones = await Phone.find().sort({ createdAt: -1 });
    res.render('list', { phones });
  } catch (error) {
    next(error);
  }
});

// 2) show "add" form
router.get('/add', (req, res) => res.render('add'));

// 3) create phone
router.post('/add', async (req, res, next) => {
  try {
    await Phone.create({
      name: req.body.name,
      description: req.body.description,
      price: Number(req.body.price)
    });
    res.redirect('/');
  } catch (error) {
    next(error);
  }
});

// 4) show "edit" form
router.get('/edit/:id', async (req, res, next) => {
  try {
    const phone = await Phone.findById(req.params.id);
    if (!phone) return res.status(404).send('Phone not found');
    res.render('edit', { phone });
  } catch (error) {
    next(error);
  }
});

// 5) save edit
router.post('/edit/:id', async (req, res, next) => {
  try {
    await Phone.findByIdAndUpdate(req.params.id, {
      name: req.body.name,
      description: req.body.description,
      price: Number(req.body.price)
    });
    res.redirect('/');
  } catch (error) {
    next(error);
  }
});

// 6) delete
router.get('/delete/:id', async (req, res, next) => {
  try {
    await Phone.findByIdAndDelete(req.params.id);
    res.redirect('/');
  } catch (error) {
    next(error);
  }
});

module.exports = router;