import { NavLink } from "react-router-dom";
import {
  HomeIcon,
  UserIcon,
  UsersIcon,
  ChartBarIcon
} from "@heroicons/react/24/outline";
import { getUser } from "../../utils/auth";

const Sidebar = () => {
  const user = getUser();

  /* ================= ROLE MENUS ================= */
  const roleMenus = {
    EMPLOYEE: [
      { name: "Overview", path: "/dashboard/employee", icon: HomeIcon },
      { name: "Work Logs", path: "/dashboard/employee/worklogs", icon: UserIcon },
      { name: "Performance", path: "/dashboard/employee/performance", icon: ChartBarIcon },
      { name: "Burnout", path: "/dashboard/employee/burnout", icon: ChartBarIcon },
      { name: "Feedback", path: "/dashboard/employee/feedback", icon: UserIcon }
    ],

    MANAGER: [
      { name: "Overview", path: "/dashboard/manager", icon: HomeIcon },
      { name: "Team Performance", path: "/dashboard/manager/performance", icon: ChartBarIcon },
      { name: "Team Burnout", path: "/dashboard/manager/burnout", icon: ChartBarIcon },
      { name: "Team Feedback", path: "/dashboard/manager/feedback", icon: UsersIcon },
      { name: "My Feedback", path: "/dashboard/manager/my-feedback", icon: UserIcon }
    ],

    HR: [
      { name: "Overview", path: "/dashboard/hr", icon: HomeIcon },
      { name: "User Management", path: "/dashboard/hr/users", icon: UsersIcon },
      { name: "Assign Managers", path: "/dashboard/hr/assign", icon: UsersIcon },
      { name: "Burnout Analytics", path: "/dashboard/hr/burnout", icon: ChartBarIcon },
      { name: "Alerts", path: "/dashboard/hr/alerts", icon: ChartBarIcon },
      { name: "Threshold Settings", path: "/dashboard/hr/settings", icon: UserIcon },
      { name: "Feedbacks", path: "/dashboard/hr/feedbacks", icon: ChartBarIcon },
      { name: "Reports & Charts", path: "/dashboard/hr/charts", icon: ChartBarIcon }
    ]
  };

  /* ================= COMMON MENUS ================= */
  const commonMenus = [
    { name: "Profile", path: "/dashboard/profile", icon: UserIcon }
  ];

  return (
    <aside className="w-72 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800 text-gray-200 min-h-screen flex flex-col">
      {/* HEADER */}
      <div className="px-8 py-6 border-b border-gray-800">
        <h2 className="text-2xl font-extrabold text-white">
          Smart Workforce
        </h2>
        <p className="text-sm text-gray-400 mt-1 uppercase tracking-widest">
          {user.role} Dashboard
        </p>
      </div>

      {/* NAV */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {/* ROLE-SPECIFIC */}
        {roleMenus[user.role]?.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-6 py-3 rounded-lg text-sm font-semibold transition
              ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-indigo-700 hover:text-white"
              }`
            }
          >
            <item.icon className="w-6 h-6" />
            {item.name}
          </NavLink>
        ))}

        {/* DIVIDER */}
        <div className="border-t border-gray-700 my-4" />

        {/* COMMON */}
        {commonMenus.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-6 py-3 rounded-lg text-sm font-semibold transition
              ${
                isActive
                  ? "bg-indigo-600 text-white"
                  : "text-gray-400 hover:bg-indigo-700 hover:text-white"
              }`
            }
          >
            <item.icon className="w-6 h-6" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      {/* FOOTER */}
      <div className="px-6 py-5 border-t border-gray-800 bg-gray-900">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-indigo-700 flex items-center justify-center text-white font-bold">
            {user.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold text-white truncate">
              {user.name}
            </p>
            <p className="text-xs text-indigo-300 uppercase">Logged in</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
