import Login from "./Login";
import Register from "./Register";
import "./App.css";
function App() {
  return (
    <div className="app">
      <h1 className="title">Welcome to My App</h1>
      <div className="auth-container">
      <Login />
      <Register/>
    </div>
   </div>
  );
}

export default App;