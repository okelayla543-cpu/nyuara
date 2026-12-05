const router = require('express').Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const c = require('../controllers/reportController');

// Publik
router.post('/', upload.single('photo'), c.create);
router.get('/', c.list);
router.get('/stats', c.stats);
router.get('/track/:code', c.track);
router.get('/:id', c.getOne);

// Khusus admin
router.put('/:id', auth, c.update);
router.delete('/:id', auth, c.remove);

module.exports = router;
