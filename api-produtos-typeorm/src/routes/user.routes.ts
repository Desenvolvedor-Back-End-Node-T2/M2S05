import { Router } from "express";
import { UserController } from "../controllers/UserController";
import { validateDto } from "../middlewares/validate";

const userRoutes = Router();

const userController = new UserController();

userRoutes.post("/users", validateDto, (req, res) =>
  userController.create(req, res),
);

userRoutes.post("/login", validateDto, (req, res) => {
  userController.login(req, res);
});

export default userRoutes;