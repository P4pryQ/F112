const opinionModel = require('../models/opinionModel');
const { DateTime } = require('luxon');

async function getAll(req, res){

    const SORT_WHITELIST = ['date','rate','author','hotel'];

    const sort =
        SORT_WHITELIST.includes(req.query.sort)
            ? req.query.sort
            : 'date';

    const order = req.query.order === 'asc' ? 1 : -1;

    let selectedHotels = req.query.hotel || [];

    if (!Array.isArray(selectedHotels)) {
        selectedHotels = [ selectedHotels ];
    }

    const opinions = await opinionModel.getAllOpinions(
        sort,
        order,
        selectedHotels
    );

    const ALL_HOTELS = [
        'Aurora Sky – Warszawa',
        'Aurora Bay – Gdańsk',
        'Aurora Forest – Zakopane'
    ];

    res.render('pages/opinions', {
        opinions,
        currentSort: sort,
        currentOrder: order,
        hotels: ALL_HOTELS,
        selectedHotels
    });
}



function getAddForm(req,res) {
    res.render('pages/add');
}

async function postAdd(req, res) {
    const { author, hotel, content } = req.body;
    let { rate } = req.body;
    const now = DateTime.now().setZone('Europe/Warsaw');
    const date = now.toFormat('dd.MM.yyyy HH:mm');
    const edited = 0;
    rate = parseInt(rate, 10);
    await opinionModel.addOpinion(author, hotel, rate, content, date, edited);
    res.redirect('/opinions');
}

async function deleteOpinion(req, res){
    await opinionModel.deleteOpinion(req.params.id);
    res.redirect('/opinions');
}

async function getEditForm(req, res){
    const opinion = await opinionModel.getOpinionsById(req.params.id);
    res.render('pages/edit', { opinion });
}

async function postEdit(req, res) {
    const { author, hotel, content } = req.body;
    let { rate } = req.body;
    const now = DateTime.now().setZone('Europe/Warsaw');
    const date = now.toFormat('dd.MM.yyyy HH:mm');
    const edited = 1;
    rate = parseInt(rate, 10);
    await opinionModel.updateOpinion(req.params.id, author, hotel, rate, content, date, edited);
    res.redirect('/opinions');
}

async function getPreview(req, res)
{
    const opinion = await opinionModel.getOpinionsById(req.params.id);
    res.render('pages/preview', { opinion });
}



module.exports = { getAll, getAddForm, postAdd, deleteOpinion, getEditForm, postEdit, getPreview };
