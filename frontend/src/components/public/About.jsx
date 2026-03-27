import PublicNavbar from "./PublicNavbar";
import Footer from "./Footer";

const About = () => {
  return (
    <>
      <PublicNavbar />

      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="relative max-w-7xl mx-auto px-8 pt-20 pb-24 text-center">
          <span className="inline-block mb-5 px-5 py-2 rounded-md bg-blue-500/10 text-blue-300 text-sm font-semibold">
            About the Platform
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Building Healthier,
            <span className="text-blue-400"> Smarter Workforces</span>
          </h1>

          <p className="text-blue-100 max-w-3xl mx-auto text-lg">
            Smart Workforce is designed to help organizations understand,
            support, and improve employee well-being through intelligent,
            data-driven insights.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="max-w-5xl mx-auto px-8 space-y-16">

          {/* PURPOSE */}
          <div>
            <h2 className="text-2xl font-extrabold mb-4 text-gray-900">
              Why Smart Workforce?
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Burnout is one of the most critical challenges in modern
              workplaces. Excessive workload, lack of visibility, and delayed
              intervention often lead to reduced productivity, disengagement,
              and high employee turnover.
              <br /><br />
              Smart Workforce addresses this problem by continuously analyzing
              workload patterns, feedback, and performance signals to detect
              burnout risks early — before they escalate into organizational
              issues.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-extrabold mb-4 text-gray-900">
              How the System Works
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              The platform collects structured inputs such as work logs,
              self-reported feedback, and role-based performance data. These
              signals are processed to generate burnout scores, workload trends,
              and actionable insights for different stakeholders.
            </p>

            <ul className="mt-6 space-y-3 text-gray-700">
              <li>Employees gain awareness of their own workload and stress</li>
              <li>Managers monitor team health and performance trends</li>
              <li>HR teams receive organization-wide analytics and alerts</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-xl border">
            <h2 className="text-2xl font-extrabold mb-4 text-gray-900">
              Real-World Impact
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              By enabling early intervention and data-backed decision-making,
              Smart Workforce helps organizations:
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-5 rounded-xl bg-blue-50">
                Reduce employee burnout and stress
              </div>
              <div className="p-5 rounded-xl bg-blue-50">
                Improve productivity and engagement
              </div>
              <div className="p-5 rounded-xl bg-blue-50">
                Support managers with actionable insights
              </div>
              <div className="p-5 rounded-xl bg-blue-50">
                Strengthen long-term organizational health
              </div>
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
