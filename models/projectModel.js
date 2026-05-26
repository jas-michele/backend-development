const {Schema, model} = require('mongoose');

const User = require('./userModel');

const projectSchema = new Schema({
    projectname: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
    }, 
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
})

const Project = model('Project', projectSchema);
module.exports = Project;