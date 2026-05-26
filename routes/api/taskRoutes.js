const router = require('express').Router();
const Task = require('../../models/taskModel');
const { authMiddleware} = require('../../utils/auth');

router.use(authMiddleware);

router.post('/projects/:projectId/tasks', async (req, res) => {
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

router.get('/projects/:projectId/tasks', async (req, res) => {

    try {
        const tasks = await Task.find({ project: req.params.projectId});
        res.json(tasks);
    } catch (error) {
        res.status(500).json(error)
    }
})

module.exports = router;