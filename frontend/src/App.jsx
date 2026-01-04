import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [userId, setUserId] = useState(localStorage.getItem("userId"));
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (userId) {
      axios
        .get(`${API}/todos/${userId}`)
        .then((res) => setTodos(res.data))
        .catch(() => setError("Failed to load todos"));
    }
  }, [userId]);

  const handleAuth = async () => {
    setError("");
    try {
      const url = isLogin ? `${API}/login` : `${API}/register`;
      const res = await axios.post(url, { username, password });

      if (isLogin) {
        localStorage.setItem("userId", res.data.userId);
        setUserId(res.data.userId);
      } else {
        alert("Signup successful. Please login.");
        setIsLogin(true);
      }
    } catch (err) {
      setError("Authentication failed");
    }
  };

  const addTodo = async () => {
    if (!text.trim()) return;
    const res = await axios.post(`${API}/todos`, {
      text,
      userId,
    });
    setTodos([...todos, res.data]);
    setText("");
  };

  const deleteTodo = async (id) => {
    await axios.delete(`${API}/todos/${id}`);
    setTodos(todos.filter((t) => t._id !== id));
  };

  const logout = () => {
    localStorage.removeItem("userId");
    setUserId(null);
    setTodos([]);
  };

  if (!userId) {
    return (
      <div className="container">
        <div className="card">
          <h2>{isLogin ? "Login" : "Sign Up"}</h2>

          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {error && <p className="error">{error}</p>}

          <button onClick={handleAuth}>
            {isLogin ? "Login" : "Create Account"}
          </button>

          <p className="link" onClick={() => setIsLogin(!isLogin)}>
            {isLogin
              ? "New user? Create account"
              : "Already have an account? Login"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <h2>My Todos</h2>
          <button className="logout" onClick={logout}>
            Logout
          </button>
        </div>

        <div className="add">
          <input
            placeholder="New todo..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button onClick={addTodo}>Add</button>
        </div>

        <ul>
          {todos.map((t) => (
            <li key={t._id}>
              {t.text}
              <button onClick={() => deleteTodo(t._id)}>❌</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
