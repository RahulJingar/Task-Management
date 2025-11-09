const Task = require('../Models/taskModel')
const Subtask = require('../Models/subTaskModel')
exports.addSubtask = async (req, res) => {
    try {
        const { parentTask, name, deadline, status } = req.body;

        if (!parentTask || !name || !deadline) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const task = await Task.findById(parentTask);
        if (!task) {
            return res.status(404).json({ message: "Parent task not found." });
        }

        const data = {
            parentTask, name, deadline, status 
        }
        const result = new Subtask(data);
        const response = await result.save();

        task.subtasks.push(response._id);
        await task.save();

        res.status(201).json({ message: "Subtask added successfully", response });
    } catch (error) {
        console.error("Error adding subtask:", error);
        res.status(500).json({ message: "Server error", error });
    }
};

exports.getSubtasksByTask = async (req, res) => {
    try {
        const { taskId } = req.params;
        console.log('hello',taskId)
        const subtasks = await Subtask.find({ parentTask: taskId });
        res.status(200).json(subtasks);
    } catch (error) {
        res.status(500).json({ message: "Error fetching subtasks", error });
    }
};


exports.updateSubtask = async (req, res) => {
    try {
        const { id } = req.params;
        const {  status } = req.body;

        const updatedSubtask = await Subtask.findByIdAndUpdate(
            id,
            {status },
            { new: true }
        );

        res.status(200).json({ message: "Subtask updated", updatedSubtask });
    } catch (error) {
        res.status(500).json({ message: "Error updating subtask", error });
    }
};


exports.deleteSubtask = async (req, res) => {
    try {
        const { id } = req.params;

        const subtask = await Subtask.findByIdAndDelete(id);
        if (!subtask) return res.status(404).json({ message: "Subtask not found" });
        await Task.findByIdAndUpdate(subtask.parentTask, { $pull: { subtasks: id } });

        res.status(200).json({ message: "Subtask deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting subtask", error });
    }
};
