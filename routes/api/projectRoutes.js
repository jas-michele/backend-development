const router = require('express').Router();
const Project = require('../../models/projectModel');
const { authMiddleware } = require('../../utils/auth');

router.use(authMiddleware);

router.post('/new', async (req, res) => {
    try {
        const project = await Project.create({
            projectname: req.body.projectname,
            description: req.body.description,
            user: req.body._id
        });

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})

module.exports = router;