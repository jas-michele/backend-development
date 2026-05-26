const {Schema, model} = require('mongoose');

const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
        unique: true,
    },
    description: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['To Do', 'In Progress', 'Done'],
        default: 'To Do'
    },
    project: {
        type: Schema.Types.ObjectId,
        ref:'Project',
        required: true,
    }
})

const Task = model('Task', taskSchema);
module.exports = Task;