import UserList from "./components/UserList";
import ErrorBoundary from "./components/ErrorBoundary";
import "./index.css";

function App() {
  return (
    <div className="app-container">
      <h1>🌐 API Fetch Error Boundary</h1>
      <ErrorBoundary>
        <UserList />
      </ErrorBoundary>
    </div>
  );
}

export default App;
