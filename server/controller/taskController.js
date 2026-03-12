import Task from '../models/Task.js';

// get: fetch records from database
async function getTasks(ctx) {
    try {
        // Query builder: call sort() and lean() on the query before awaiting
        const tasks = await Task.find().sort({ createdAt: -1 }).lean();
        ctx.body = { success: true, data: tasks };
    } catch (error) {
        ctx.status = 500;
        ctx.body = { success: false, message: 'failed to fetch tasks' };
    }

}

//post: insert records into database
async function addTask(ctx) {
    try {
        const {name} = ctx.request.body;
        if (!name) {
            ctx.status = 400;
            ctx.body = {success: false, message: "Task name is required"};
            return;
        }
        const newTask = new Task({name});
        await newTask.save();

        ctx.body = {success: true, data: newTask, message: "task added"};
    } catch (error) {
        ctx.status = 500;
        ctx.body = {success: false, message: error.message};
    }
}

//put: update records in database
async function updateTask(ctx) {
    try {
        const {id} = ctx.params;
        const {isCompleted} = ctx.request.body;
        
        const updatedTask = await Task.findByIdAndUpdate(
            id, {isCompleted},
            {new: true});
        if (!updatedTask) {     
            ctx.status = 404;
            ctx.body = {success: false, message: 'task not found'};
            return;
        }
        ctx.body = {success: true, data: updatedTask};
    } catch (error) {
        ctx.status = 500;
        ctx.body = {success: false, message:'failed to update task'};
    }

}

//delete: delete records from database
async function deleteTask(ctx) {
    try {
        const {id} = ctx.params;
        const deleted = await Task.findByIdAndDelete(id);

        if (!deleted) {
            ctx.status = 404;
            ctx.body = {success: false, message: 'task not found'};
            return;
        }
        ctx.body = {success: true, message: 'task deleted successfully'};
    } catch (error) {
        ctx.status = 500;
        ctx.body = {success: false, message:'failed to delete task'};
    }
}

export {getTasks, addTask, updateTask, deleteTask}