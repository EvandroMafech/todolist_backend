const express = require("express")
const path = require("path")
const tasksController = require("./controllers/tasksController")
const tasksMiddelware = require("./middlewares/tasksMiddleware")

const router = express.Router()

router.get("/", (req, res) => { 
  res.sendFile(path.join(__dirname,"..","..", "frontend", "index.html"));
});

router.get("/tasks",tasksController.getAll)
router.post("/tasks",tasksMiddelware.validateFieldTtitle,tasksController.createTask)
router.delete("/tasks/:id",tasksController.deleteTask)
router.put("/tasks/:id",
    tasksMiddelware.validateFieldTtitle,
    tasksMiddelware.validateFieldStatus,
    tasksController.updateTask
);

module.exports = router