import express from "express";
import cors from "cors";
import { Sequelize, DataTypes } from "sequelize";
// import mongoose from "mongoose";

const sqlDB = new Sequelize({
  dialect: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "qwer1234",
  database: "oz_back_middle",
  define: {
    freezeTableName: true,
    timestamps: false,
  },
});
const User = sqlDB.define("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});
// try {
//   await sqlDB.sync({ force: true });
// } catch (error) {
//   console.log(error);
// }

const usersToJSon = (users) => {
  return users.map((user) => {
    return {
      id: user.id,
      name: user.name,
    };
  });
};

// mongoose.connect("mongodb://localhost:27017/oz_back_middle");

const app = express();
app.use(cors());

app.use((req, res, next) => {
  console.log(req.url, req.method);
  next();
});
app.use(express.json());

app.get("/", (req, res) => {
  // 서치파라미터에 값이 있으면 오류처리
  if (req.query) {
    throw new Error("Search parameter is required", {
      statusCode: 400,
    });
  }
  res.send("Hello World");
});

app.get("/test1", async (req, res) => {
  try {
    const users = await User.findAll();
    console.log(users);
    res.json(usersToJSon(users));
  } catch (error) {
    console.log(error);
    res.status(500).json({
      error: "Internal Server Error",
      message: "Something went wrong",
    });
  }
});

app.post("/test2", (req, res) => {
  const body = req.body;
  console.log(body);
  // id와 title이 모두 있으면 ok,
  // 하나라도 없으면 오류 발생
  if (!body.id || !body.title) {
    throw new Error("Bad Request", {
      statusCode: 400,
    });
  }
  res.send("Hello World");
});

app.use((err, req, res, next) => {
  console.log(err);
  const statusCode = err.statusCode || 500;
  if (statusCode === 500) {
    return res.status(statusCode).json({
      error: "Internal Server Error",
      message: "Something went wrong",
    });
  }
  res.status(statusCode).json({
    error: err.name,
    message: err.message,
  });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
