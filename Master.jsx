import { Link, Outlet } from "react-router-dom";
import "./styles.css";

function Master() {
  return (
    <>
    
      <div className="nav">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

    
      <Outlet />
    </>
  );
}

export default Master;
