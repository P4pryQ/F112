const { ObjectId } = require('mongodb');
const { getDB } = require('../data/connection');

async function getAllOpinions(sortField = 'date', order = -1, hotels = []) {

    const db = getDB();

    let filter = {};

    if (hotels.length > 0) {
        filter.hotel = { $in: hotels };
    }

    return await db
        .collection('opinions')
        .find(filter)
        .sort({ [sortField]: order })
        .toArray();
}



async function getOpinionsById(id) {
    const db = getDB();
    return await db.collection('opinions')
    .findOne({ _id: new ObjectId(id) });
}

async function addOpinion(author, hotel, rate, content, date, edited)
{
    const db = getDB();
    await db.collection('opinions').insertOne({author, hotel, rate, content, date, edited });
}

async function deleteOpinion(id) {
    const db = getDB();
    await db.collection('opinions').deleteOne({ _id: new ObjectId(id) });
}

async function updateOpinion(id, author, hotel, rate, content, date, edited)
{
    const db = getDB();
    await db.collection('opinions').updateOne(
        { _id: new ObjectId(id) },
        { $set: { author, hotel, rate, content, date, edited } }
    );
}

module.exports = {getAllOpinions, getOpinionsById, addOpinion, deleteOpinion, updateOpinion};