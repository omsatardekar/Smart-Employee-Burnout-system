const ImpactSection = () => {
  return (
    <section className="relative py-32 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-200 rounded-full blur-3xl opacity-30"></div>

      <div className="relative max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-24 items-center">

        {/* ================= LEFT CONTENT ================= */}
        <div>
          <span className="inline-flex items-center gap-2 mb-6 px-6 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
            Impact & Outcomes
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-8 text-gray-900">
            Turning Workforce
            <br />
            <span className="text-blue-600">Data into Awareness</span>
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-xl">
            Modern organizations struggle to identify stress and overload
            before it affects people and outcomes. Smart Workforce focuses
            on visibility — helping teams recognize patterns, reflect early,
            and support healthier work environments.
          </p>

          <div className="grid sm:grid-cols-2 gap-6 text-gray-700">
            <div className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">●</span>
              <p>Encourages proactive workload awareness</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">●</span>
              <p>Improves transparency between roles</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">●</span>
              <p>Supports early conversations around stress</p>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-blue-600 text-xl">●</span>
              <p>Promotes healthier work culture</p>
            </div>
          </div>
        </div>

        {/* ================= RIGHT ================= */}
        <div className="grid gap-8">

          <div className="group bg-white rounded-3xl p-8 border shadow-sm hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-3 text-gray-900">
              Early Visibility
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Provides early signals through work logs and feedback,
              helping stakeholders notice potential stress patterns
              before they escalate.
            </p>
          </div>

          <div className="group bg-white rounded-3xl p-8 border shadow-sm hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-3 text-gray-900">
              Role-Specific Insights
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Employees, managers, and HR each receive information
              tailored to their responsibilities — reducing noise
              and improving clarity.
            </p>
          </div>

          <div className="group bg-white rounded-3xl p-8 border shadow-sm hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-3 text-gray-900">
              Better Decision Support
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Enables informed discussions and thoughtful interventions
              based on observed patterns rather than assumptions.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ImpactSection;
