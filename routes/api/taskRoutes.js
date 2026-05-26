const router = require('express').Router();
const Task = require('../../models/taskModel');
const { authMiddleware} = require('../../utils/auth');

router.use(authMiddleware);

router.post('/:projectId/tasks', async (req, res) => {
    try {

        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status,
            project: req.params.projectid
        });

        res.status(201).json(task)
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})

router.get('/:projectId/tsaks', asynce (req, res) => {

    try
})

module.exports = router;