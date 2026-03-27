const features = [
  {
    title: "Performance Awareness",
    desc:
      "Helps individuals and teams understand workload patterns and performance trends through structured data views.",
    accent: "text-blue-500",
  },
  {
    title: "Burnout Risk Visibility",
    desc:
      "Provides early indicators based on feedback and work activity, supporting timely reflection and discussion.",
    accent: "text-rose-500",
  },
  {
    title: "Role-Based Experience",
    desc:
      "Tailors information for Employees, Managers, and HR to ensure clarity, relevance, and reduced cognitive load.",
    accent: "text-emerald-500",
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative py-32 bg-white overflow-hidden">
      
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-40"></div>

      <div className="relative max-w-7xl mx-auto px-8">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-24">
          <span className="inline-block mb-6 px-6 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold tracking-wide">
            Core Capabilities
          </span>

          <h3 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900">
            Designed to Support
            <span className="text-blue-600"> Smarter Work</span>
          </h3>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Smart Workforce focuses on visibility, clarity, and structure —
            enabling organizations to better understand workload, well-being,
            and performance across roles.
          </p>
        </div>

        {/* ================= FEATURE CARDS ================= */}
        <div className="grid md:grid-cols-3 gap-12">
          {features.map((f, idx) => (
            <div
              key={idx}
              className="group bg-white border rounded-3xl p-10 shadow-sm hover:shadow-xl transition"
            >
              <div className="mb-6">
                <span className={`text-sm font-semibold tracking-wide ${f.accent}`}>
                  FEATURE {idx + 1}
                </span>
              </div>

              <h4 className="text-2xl font-extrabold mb-4 text-gray-900 group-hover:text-blue-600 transition">
                {f.title}
              </h4>

              <p className="text-gray-600 text-lg leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
