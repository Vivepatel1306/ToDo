import mongoose from "mongoose";
import todoModel from "../models/todoModel.js";


export const createToDo = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title || !description) {
            return res.status(301).json({
                message: "fill all the credentials",
                success: false
            })
        }

        const newToDo = new todoModel({
            title, description, createdBy: req.user.id
        })
        newToDo.save();

        return res.status(200).json({
            message: "ToDo Model created",
            success: true,
            todo: newToDo
        })

    } catch (error) {
        return res.status(301).json({
            message: "Error while creating todo"
        })
    }

}


export const getToDO = async (req, res) => {
    try {
        const { userId } = req.params;

        if (!userId) {
            res.status(400).json({
                message: "UserId required",
                success: false
            })
        }

        const todo = await todoModel.find({ createdBy: new mongoose.Types.ObjectId(userId) });

        if (todo.length === 0) {
            return res.status(404).json({
                message: "Todo Not Found",
                success: false
            });
        }

        return res.status(200).json({
            message: "ToDo Found",
            todo,
            success: true
        })
    }

    catch (error) {
        console.log(error)
        return res.status(301).json({
            message: "Error while Getting todo",
            success: false
        })
    }
}


export const deleteToDo = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        message: "Todo id is required",
        success: false,
      });
    }

    const todo = await todoModel.findByIdAndDelete(id);

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Todo deleted successfully",
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Error deleting todo",
      success: false,
      error: error.message,
    });
  }
};


export const updatedToDo = async (req, res) => {
    try {
         const { id } = req.params;
    const { newTitle, newDescription } = req.body;

    if (!id) {
        return res.status(404).json({
            message: "User Id not found"
        })
    }
    const todo = await todoModel.findById(id);
    if (!todo) {
        return res.status(404).json({
            message: "User Id not found"
        })
    }
    todo.title = newTitle.trim();
    todo.description = newDescription.trim();

    await todo.save();
    return res.status(200).json({
        message: "ToDo Updtaed Succesfully",
        todo,
        success:true
    })

    } catch (error) {
        return res.status(301).json({
            message:"Error in updating",
            success:false
        })
    }
   
}
