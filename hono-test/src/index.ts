import { Hono } from "hono";
import { cors } from "hono/cors";
import { connectDb } from "./util/connectDB.js";
import { Schema, model } from "mongoose";

const todoSchema = new Schema({
  title: String,
  isDone: Boolean,
});

const todoModel = model("todo", todoSchema);

const app = new Hono();

app.use("*", cors());

app.get("/", async (c) => {
  await connectDb();
  return c.json({
    message: "hello",
  });
});

// 1. Get todos -> Buh todog haruulna
app.get("/todos", async (c) => {
  await connectDb();

  const todos = await todoModel.find();

  console.log("TODOS", todos);

  return c.json({
    todos,
  });
});

// 2. Get todo by id -> Id gaarn neg shirheg todo haruulna
// app.get("/todo/:id", (c) => {
//   const id = c.req.param("id");

//   const foundTodo = todos.find((todo) => todo.id === id);

//   if (!foundTodo) {
//     return c.json(
//       {
//         message: "Todo not found",
//       },
//       404
//     );
//   }

//   return c.json(
//     {
//       message: "Success",
//       todo: foundTodo,
//     },
//     200
//   );
// });

// 3. Create Todo -> Shine todo oruulna
app.post("/todo", async (c) => {
  await connectDb();
  const input = await c.req.json();

  if (!input.title) {
    return c.json(
      {
        message: "Title alga",
      },
      400
    );
  }

  const todo = await todoModel.create({
    title: input.title,
    isDone: false,
  });

  return c.json({
    message: "Success",
    todo: todo,
  });
});

// 4. Update Todo -> Baigaa todogee id gaar barij avch zasna (Biy daaj sudlah)
app.put("/todo/:id", async (c) => {
  await connectDb();

  const id = c.req.param("id");
  const body = await c.req.json();

  const todo = await todoModel.findByIdAndUpdate(id, body);

  return c.json({
    message: "Updated successfully",
    todo: todo,
  });
});

// 5. Delete Todo -> Todo listeesee id gaarn ustgana (Biy daaj sudlah)
// app.delete("/todo/:id", async (c) => {
//   const id = c.req.param("id");

//   const todos = await getTodos();

//   const index = todos.findIndex((t: any) => t.id === id);

//   if (index === -1) {
//     return c.json({ message: "Todo not found" }, 404);
//   }

//   const deleted = todos.splice(index, 1);

//   return c.json({
//     message: "Deleted successfully",
//     todo: deleted[0],
//     todos,
//   });
// });

// 200 -> OK
// 300 -> Redirect
// 400 -> Client error -> password buruur bn, hereglegch oldsongu,
// 500 -> Server error -> serveriin logiciin aldaa, server untarsan aldaa, server codnii aldaa

app.get("/hello", (c) => {
  return c.json(
    {
      message: "Hello",
    },
    200
  );
});

export default app;
