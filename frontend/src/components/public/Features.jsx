import PublicNavbar from "./PublicNavbar";
import Footer from "./Footer";

const Features = () => {
  return (
    <>
      <PublicNavbar />

      {/* ================= FEATURES HERO ================= */}
      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        
        {/* Grid background */}
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="relative max-w-7xl mx-auto px-8 pt-20 pb-24 text-center">
          <span className="inline-block mb-5 px-5 py-2 rounded-md bg-blue-500/10 text-blue-300 text-sm font-semibold">
            Platform Capabilities
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Features Built for a
            <span className="text-blue-400"> Healthy Workforce</span>
          </h1>

          <p className="text-blue-100 max-w-3xl mx-auto text-lg">
            Smart Workforce provides role-based tools that help employees stay
            balanced, managers support their teams, and HR make informed,
            data-driven decisions.
          </p>
        </div>
      </section>

      {/* ================= FEATURE SECTIONS ================= */}
      <section className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-8 space-y-24">

          {/* ================= EMPLOYEE ================= */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-blue-600 font-semibold text-sm">
                EMPLOYEE FEATURES
              </span>
              <h2 className="text-3xl font-extrabold mt-3 mb-6">
                Self-Awareness & Balance
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Employees gain visibility into their own workload and mental
                well-being, helping them recognize burnout early and maintain
                sustainable performance.
              </p>

              <ul className="space-y-3 text-gray-700">
                <li>Daily workload & hours tracking</li>
                <li>Personal burnout score & risk level</li>
                <li>Self-reported feedback & stress check-ins</li>
                <li>Performance insights over time</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border">
              <h3 className="font-bold mb-4 text-gray-800">
                What Employees See
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-blue-50">
                  <p className="text-sm text-gray-500">Burnout Score</p>
                  <p className="text-2xl font-extrabold text-blue-600">Low</p>
                </div>
                <div className="p-5 rounded-xl bg-blue-50">
                  <p className="text-sm text-gray-500">Avg Hours</p>
                  <p className="text-2xl font-extrabold text-blue-600">7.8</p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= MANAGER ================= */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 bg-white rounded-3xl p-8 shadow-xl border">
              <h3 className="font-bold mb-4 text-gray-800">
                Manager Insights
              </h3>
              <div className="space-y-4">
                <div className="p-5 rounded-xl bg-amber-50">
                  <p className="text-sm text-gray-500">Team Risk</p>
                  <p className="text-xl font-bold text-amber-600">
                    Medium
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-amber-50">
                  <p className="text-sm text-gray-500">Overloaded Members</p>
                  <p className="text-xl font-bold text-amber-600">
                    2 Employees
                  </p>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <span className="text-amber-600 font-semibold text-sm">
                MANAGER FEATURES
              </span>
              <h2 className="text-3xl font-extrabold mt-3 mb-6">
                Support Teams Proactively
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                Managers can monitor team-level workload and burnout signals,
                enabling early conversations and smarter task distribution.
              </p>

              <ul className="space-y-3 text-gray-700">
                <li>Team workload overview</li>
                <li>Burnout risk detection per employee</li>
                <li>Performance trend analysis</li>
                <li>Manager feedback submission</li>
              </ul>
            </div>
          </div>

          {/* ================= HR ================= */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-purple-600 font-semibold text-sm">
                HR FEATURES
              </span>
              <h2 className="text-3xl font-extrabold mt-3 mb-6">
                Workforce-Level Intelligence
              </h2>
              <p className="text-gray-600 text-lg mb-6">
                HR teams get a holistic view of organizational health, enabling
                data-backed policies, early intervention, and improved employee
                retention.
              </p>

              <ul className="space-y-3 text-gray-700">
                <li>Organization-wide burnout analytics</li>
                <li>Alerts for high-risk teams</li>
                <li>Manager-employee mapping</li>
                <li>Threshold & policy controls</li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl border">
              <h3 className="font-bold mb-4 text-gray-800">
                HR Dashboard Snapshot
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-5 rounded-xl bg-purple-50">
                  <p className="text-sm text-gray-500">High-Risk Teams</p>
                  <p className="text-2xl font-extrabold text-purple-600">
                    2
                  </p>
                </div>
                <div className="p-5 rounded-xl bg-purple-50">
                  <p className="text-sm text-gray-500">Org Burnout Avg</p>
                  <p className="text-2xl font-extrabold text-purple-600">
                    Medium
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Features;
