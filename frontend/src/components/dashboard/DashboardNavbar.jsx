import { useNavigate } from "react-router-dom";
import { getUser } from "../../utils/auth";

const DashboardNavbar = () => {
  const navigate = useNavigate();
  const user = getUser();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <header className="bg-white border border-gray-200 rounded-lg px-8 py-4 flex items-center justify-between shadow-sm">
      <div>
        <h1 className="text-xl font-bold text-gray-900 tracking-wide select-none">
          Dashboard
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Welcome,{" "}
          <span className="font-semibold text-indigo-600">
            {user.name}
          </span>
        </p>
      </div>

      <div className="flex items-center gap-5">

        <span className="text-xs font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full select-none shadow-sm">
          {user.role}
        </span>

        <span className="h-6 w-px bg-gray-300"></span>

        <button
          onClick={logout}
          className="px-5 py-2 text-sm font-semibold text-indigo-700 border border-indigo-700 rounded-md
                     hover:bg-indigo-700 hover:text-white transition duration-200 ease-in-out shadow-sm
                     focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-opacity-50"
          aria-label="Logout"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default DashboardNavbar;
