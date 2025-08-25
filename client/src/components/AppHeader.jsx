import { useContext } from "react";
import { UserDataContext } from "../contexts/UserDataContext";

function AppHeader() {
  const dataContext = useContext(UserDataContext);

  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2 style={{ display: "flex", alignItems: "center", columnGap: "10px" }}>
        สวัสดีคุณ{" "}
        <img
          src={dataContext.avatar}
          alt="avatar"
          style={{ borderRadius: "100%" }}
        />
        {dataContext.username}{" "}
      </h2>
    </div>
  );
}

export default AppHeader;
