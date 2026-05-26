const router = require('express').Router();
const Project = require('../../models/projectModel');
const { authMiddleware } = require('../../utils/auth');

router.use(authMiddleware);

router.post('/new', async (req, res) => {
    try {
        const project = await Project.create({
            projectname: req.body.projectname,
            description: req.body.description,
            user: req.user._id
        });

        res.status(201).json(project);
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
})

router.get('/', async (req, res) => {

    try {
        const projects = await Project.find({user: req.user._id});
        res.json(projects);
    } catch (error) {
        res.status(500).json(error)
    }
});

router.get('/:id', async (req, res) => {

    try {
        const project = await Project.findById(req.params.id)

        if (!project) {
            return res.status(404).json({
                message: 'Project not found'
            });
        }

        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: 'Unauthorized'
            })
        }

        res.json(project)
    } catch (error) {

        res.status(500).json({
            message: error.message
        })
    }

})

router.put('/:id', async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);
        if (!project) {
            return res.status(400).json({
                message: "No project found with this id"
            })
        }

        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "User is not authorized to update this project"
            })
        }

        const updateProject = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(updateProject);
    } catch (error) {
        res.status(500).json(error);
    }
})

router.delete('/:id', async (req, res) => {

    try {
        const project = await Project.findById(req.params.id);

        if(!project) {
            return res.status(404).json({
                message: "No project with this id"
            });
        }

        if (project.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "User is not authorized to delete this project" });
        }

           await Project.findByIdAndDelete(req.params.id)
           res.json({
            message: 'Project deleted successfully'
           })
    } catch (error) {
        res.status(500).json(error)
    }

})


 

module.exports = router;