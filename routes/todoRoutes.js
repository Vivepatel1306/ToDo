import { Router } from "express";
import { requireSignIn } from "../middlewares/requireSignIn.js";
import { createToDo, deleteToDo, getToDO, updatedToDo } from "../controllers/todoController.js";

const todoRoutes=Router()

todoRoutes.post("/create",requireSignIn,createToDo)
todoRoutes.get("/get/:userId",requireSignIn,getToDO)
todoRoutes.put("/update/:id",requireSignIn,updatedToDo)
todoRoutes.delete("/delete/:id",requireSignIn,deleteToDo)

export default todoRoutes;