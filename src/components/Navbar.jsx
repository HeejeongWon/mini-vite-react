import { NavLink } from "react-router";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* className을 주지 않아도 현재 페이지 링크에 active 클래스가 자동으로 붙음 */}
      <NavLink to="/">홈</NavLink>
      <NavLink to="/projects">프로젝트</NavLink>
      <NavLink to="/contact">연락처</NavLink>
    </nav>
  );
}

export default Navbar;
