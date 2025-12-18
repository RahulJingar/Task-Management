const taskModel = require('../Models/taskModel')
const userModel = require('../Models/userModel')

exports.createTask = async (req, res) => {
    console.log(req.user._id)
    const { task, assignedTo, deadline } = req.body
    const assignedTask = {
        task, assignedTo, assignedBy: req.user, deadline
    }
    const result = new taskModel(assignedTask)
    const response = await result.save()
    res.status(200).json(response)
}
exports.getTaskby = async (req, res) => {
    const userDetails = req.user.id
    console.log(userDetails)
    const taskNew = await taskModel.find({ assignedBy: userDetails })
    console.log('task', taskNew)
    res.status(200).json(taskNew)
}
exports.getOne = async (req,res)=>{
      const userDetails = req.user.id
    console.log('UserDetails',userDetails)
  
    const {id} =req.params
    console.log('ID',id)
    const getOne = await taskModel.find({assignedBy:id,assignedTo:userDetails}).populate("subtasks")
    res.status(200).json(getOne)
}

exports.getTaskTo = async (req, res) => {
    const taskNew = await taskModel.find().populate('assignedTo','name ').populate('assignedBy','name')
    res.status(200).json(taskNew)
}
exports.getAssignedTasks = async (req, res) => {
    try {
        const userId = req.user.id;
        const tasks = await taskModel.find({ assignedTo: userId })
            .populate("assignedBy", "name email")
            .populate("assignedTo", "name email");
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
exports.getAssignedTasksOthers = async (req, res) => {
    try {
        const userId = req.user.id;
        const tasks = await taskModel.find({ assignedBy: userId })
            .populate("assignedBy", "name email")
            .populate("assignedTo", "name email")
            .populate("subtasks",);
            
        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}
exports.updateStatus = async (req, res) => {
    const { taskId, status } = req.body
    const completedTask = await taskModel.findByIdAndUpdate(taskId, { status })
    console.log(completedTask)
}
exports.sortByStatus = async (req, res) => {
    try {
        const userId = req.user.id;
        const { status } = req.body;
        const {id}= req.params
        console.log('check1',id)
        const sortByStatus = await taskModel
            .find({ assignedTo: userId,assignedBy:id, status: status })
            .populate('assignedBy', 'name email')
            .populate('assignedTo', 'name email');

        res.status(200).json(sortByStatus);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
};

exports.sortByDate = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { assignedDate, deadline } = req.body;
    console.log('dates',new Date(assignedDate),new Date(deadline))
    const sortByDate = await taskModel
      .find({
        assignedBy: id,
        assignedTo: userId,
        assignedDate: {
          $gte: new Date(assignedDate),
          $lte: new Date(deadline),
        },
      })
      .populate("assignedBy", "name email")
      .populate("assignedTo", "name email");

    res.status(200).json(sortByDate);
  } catch (error) {
    console.error("Error filtering by date:", error);
    res.status(500).json({ error: error.message });
  }
};


exports.getTaskCountUser = async(req,res)=>{
    const user = await userModel.find()
    const userId = req.user.id
    console.log(user)
    const result = []
    for(let i=0;i<user.length;i++){
            const getTaskCountUser = await taskModel.countDocuments({assignedTo:userId,assignedBy:user[i]})
            if(getTaskCountUser>0){
                result.push({name:user[i].name,totalTasks:getTaskCountUser,userId:user[i]._id})
            }
        }
            res.status(200).json(result)
       
    // console.log(userId)
    // const getTaskCountUser = await taskModel.find({assignedBy:userId}).populate('assignedBy')
    // console.log(getTaskCountUser)
}

exports.updateTask = async (req, res) => {
   try {
    const { id } = req.params;
    const { task, deadline } = req.body;
    console.log('iddd',id)
    if (!task || !deadline) {
      return res.status(400).json({ message: "Task and deadline required" });
    }

    const updatedTask = await taskModel.findByIdAndUpdate(
      id,
      { task, deadline }
    );

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.json({ message: "Task updated successfully", task: updatedTask });
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ message: "Server error" });
  }
};


exports.deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedTask = await taskModel.findByIdAndDelete(id);
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting task", error: err.message });
  }
};



exports.getAssignById = async (req, res) => {
  try {
    const { userId } = req.params;
    const tasks = await Task.find({ assignedBy: userId }).populate("assignedTo", "name email");
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// router.get("/assignedby/:userId", async (req, res) => {
//   try {
//     const { userId } = req.params;
//     const tasks = await Task.find({ assignedBy: userId }).populate("assignedTo", "name email");
//     res.status(200).json(tasks);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });
