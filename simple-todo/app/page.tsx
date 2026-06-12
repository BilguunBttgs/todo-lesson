"use client";

import axios from "axios";
import { useEffect, useState } from "react";

type TodoType = {
  id: string;
  title: string;
  isDone: boolean;
};

export default function Home() {
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [value, setValue] = useState("");

  const getTodos = async () => {
    const response = await axios.get("http://localhost:3001/todos");

    console.log("RESPONSE", response);

    setTodos(response.data.todos);
  };

  useEffect(() => {
    getTodos();
  }, []);

  const onChange = (e) => {
    const { value } = e.target;
    setValue(value);
  };

  const addTodo = async () => {
    const response = await axios.post("http://localhost:3001/todo", {
      id: (todos.length + 1).toString(),
      title: value,
    });

    console.log("RESPONSE", response);
    getTodos();
    setValue("");
  };

  return (
    <div className="flex flex-col gap-4 flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="flex gap-4">
        <input
          value={value}
          onChange={onChange}
          className="bg-mist-100 text-black text-2xl"
          type="text"
        />
        <button onClick={addTodo} className="bg-blue-600 text-white px-4 py-2">
          Add
        </button>
      </div>

      {todos.map((todo) => {
        return (
          <div
            className="w-[300px] px-4 py-2 bg-mist-700 rounded-sm"
            key={todo.id}
          >
            {todo.title}
          </div>
        );
      })}
    </div>
  );
}
