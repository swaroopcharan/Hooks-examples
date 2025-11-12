import React, { useState } from "react";
import UseMemo from "./UseMemo";
import TodoList from "./TodoList";
import UserProfile from "./UserProfile";
import UseRef from "./UseRef";
import LoginForm from "./LoginForm";
import SearchApp from "./SearchApp";
import NameSaver from "./NameSaver";
import MyButton from "./MyButton";
import Navbar from "./Navbar";
import { ThemeProvider } from "./ThemeContext";
import "./App.css";
import "./index.css";

const App = () => {
  const [userId, setUserId] = useState(1);

  const todos = [
    { id: 1, text: "Learn React" },
    { id: 2, text: "Practice Hooks" },
    { id: 3, text: "Build a Project" },
  ];

  return (
    <ThemeProvider>
      <div className="App">
        <Navbar />

        <main>
          <section className="card">
            <h2>useMemo Example</h2>
            <UseMemo />
          </section>
          <section className="card">
            <h2>useCallback Example</h2>
            <TodoList initialTodos={todos} />
          </section>
          <section className="card">
            <h2>useEffect Example</h2>
            <label htmlFor="userIdInput">Enter User ID (1–10): </label>
            <input
              id="userIdInput"
              type="number"
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              style={{ padding: "5px", margin: "8px", width: "60px" }}
            />
            <UserProfile userId={userId} />
          </section>
          <section className="card">
            <h2>useRef Example</h2>
            <SearchApp />
          </section>
          <section className="card">
            <h2>useLocalStorage Example</h2>
            <NameSaver />
          </section>
          <section className="card">
            <h2>useRef with DOM Example</h2>
            <UseRef />
          </section>
          <section className="card">
            <h2>useReducer Example</h2>
            <LoginForm />
          </section>
          <section className="card">
            <h2>this keyword Example</h2>
            <MyButton />
          </section>
        </main>

        <footer>
          <p>© 2025 Swaroop Charan Pasala</p>
        </footer>
      </div>
    </ThemeProvider>
  );
};

export default App;
