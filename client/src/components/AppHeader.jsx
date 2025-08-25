import { useUser } from "../context/UserContext.jsx";

function AppHeader() {
  const user = useUser();
  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ {user?.username}</h2>
    </div>
  );
}

export default AppHeader;
