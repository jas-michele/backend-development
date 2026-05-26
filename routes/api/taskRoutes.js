const router = require('express').Router();
const Project = require('../../models/projectModel');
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

router.put('/tasks/:taskId', async (req, res) => {
    try {
        const task = await Task.findById(req.params.taskId);
 
        if(!task) {
            return res.status(400).json({
                message: "No task found with this id"
            })
        }

        const project = await Project.findById(task.project);

        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "User is not authorized to update this task"
            })
        }

        const updateTask = await Task.findByIdAndUpdate(
            req.params.taskId,
            req.body,
            { new: true}
        );

        res.json(updateTask)
    } catch (error) {
        res.status(500).json(error)
    }
})

router.delete('/tasks/:taskId', async (req, res) => {
    try {
        const task = await Task.findById(req.params.taskId);

        if(!task) {
            return res.status(404).json({
                message: "No task with this id "
            })
        }

        const project = await Project.findById(task.project);

        if(project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "User is not authorized to delete task"
            })
        }

        await Task.findByIdAndDelete(req.params.taskId);
        res.json({
            message: "Task deleted successfully"
        })
    } catch (error) {
        res.status(500).json(error);
        
    }
})

module.exports = router;