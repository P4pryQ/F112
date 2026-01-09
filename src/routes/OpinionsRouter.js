const express = require('express');
const router = express.Router();
const opinionController = require('../controllers/opinionController');

router.get('/', (req, res) => {
    res.render('pages/index');
});

router.get('/opinions', opinionController.getAll);
router.get('/add', opinionController.getAddForm);
router.post('/add', opinionController.postAdd);
router.post('/delete/:id', opinionController.deleteOpinion);
router.get('/edit/:id', opinionController.getEditForm);
router.post('/edit/:id', opinionController.postEdit);
router.get('/preview/:id', opinionController.getPreview)

module.exports = router;
