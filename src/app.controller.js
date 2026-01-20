import express from "express";
import { connectionDB } from "./DB/connectionDB.js";

import userRouter from "./modules/users/user.controller.js";
import postRouter from "./modules/posts/post.controller.js";
import commentRouter from "./modules/comments/comment.controller.js";

const app = express();
const port = 3000;

const bootstrap = () => {
  app.use(express.json());

  connectionDB();

  app.use("/users", userRouter);
  app.use("/posts", postRouter);
  app.use("/comments", commentRouter);

  app.get("/", (req, res, next) => {
    res.json({ message: "Welcome on my app" });
  });

  app.use("/*demo", (req, res, next) => {
    res.status(404).json({ message: "Invalid Url" });
  });
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
};

export default bootstrap;
