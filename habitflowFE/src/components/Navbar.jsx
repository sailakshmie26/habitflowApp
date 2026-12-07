import habitFlowAPPIcon from "../assets/habitFlowAPPIcon.png";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/auth/authSlice";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const loggedinUser = useSelector((state) => state.users.loggedinUser);
  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/");
  };

  return (
    <div className="sticky top-0 z-50 flex justify-between items-center gap-2 px-3 sm:px-6 md:px-8 py-3 bg-white shadow-sm">
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <img
          src={habitFlowAPPIcon}
          alt="HabitFlowAPPIcon"
          className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 hover:scale-110 transition"
        />
        <h1 className="text-lg sm:text-xl md:text-2xl text-purple-900 font-bold tracking-wide">
          HABIT FLOW
        </h1>
      </div>

      <div className="flex items-center gap-2">
        {location.pathname === "/" && (
          <Link to={"/register"}>
            <button className="bg-purple-900 hover:bg-purple-500 text-white font-medium text-xs sm:text-sm py-2 px-3 sm:px-5 rounded-full transition">
              REGISTER
            </button>
          </Link>
        )}
        {location.pathname === "/register" && (
          <Link to={"/"}>
            <button className="bg-purple-900 hover:bg-purple-500 text-white font-medium text-xs sm:text-sm py-2 px-3 sm:px-5 rounded-full transition">
              LOGIN
            </button>
          </Link>
        )}
        {location.pathname.startsWith("/dashboard") && loggedinUser && (
          <button
            onClick={handleLogout}
            className="bg-purple-900 hover:bg-purple-500 text-white font-medium text-xs sm:text-sm py-2 px-3 sm:px-5 rounded-full transition"
          >
            LOGOUT
          </button>
        )}
      </div>
    </div>
  );
};

export default Navbar;
