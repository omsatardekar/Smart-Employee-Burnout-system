const RoleSection = () => {
  return (
    <section
      id="features"
      className="relative py-32 bg-neutral-950 text-white overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-500/10 rounded-full blur-3xl opacity-20"></div>

      <div className="relative max-w-7xl mx-auto px-8">

        <div className="text-center mb-28">
          <span className="inline-block mb-6 px-6 py-2 rounded-full border border-white/10 text-sm tracking-wide text-blue-400">
            Role-Based Experience
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
            Built for Every
            <span className="text-blue-500"> Stakeholder</span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            The system adapts its interface and insights based on responsibility,
            ensuring clarity and relevance for each role.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">

          {/* EMPLOYEE */}
          <div className="group relative border border-white/10 rounded-3xl p-10 bg-white/5 backdrop-blur-sm transition hover:bg-white/10">
            <div className="mb-6">
              <span className="text-sm text-blue-400 tracking-wide">
                EMPLOYEE
              </span>
            </div>

            <h3 className="text-3xl font-extrabold mb-5">
              Self Awareness
            </h3>

            <p className="text-gray-300 text-lg leading-relaxed">
              Employees can reflect on their workload and feedback patterns,
              encouraging awareness and healthier work habits.
            </p>
          </div>

          {/* MANAGER */}
          <div className="group relative border border-white/10 rounded-3xl p-10 bg-white/5 backdrop-blur-sm transition hover:bg-white/10">
            <div className="mb-6">
              <span className="text-sm text-green-400 tracking-wide">
                MANAGER
              </span>
            </div>

            <h3 className="text-3xl font-extrabold mb-5">
              Team Visibility
            </h3>

            <p className="text-gray-300 text-lg leading-relaxed">
              Managers gain a structured overview of team workload and trends,
              supporting timely guidance and balanced performance.
            </p>
          </div>

          {/* HR */}
          <div className="group relative border border-white/10 rounded-3xl p-10 bg-white/5 backdrop-blur-sm transition hover:bg-white/10">
            <div className="mb-6">
              <span className="text-sm text-purple-400 tracking-wide">
                HR
              </span>
            </div>

            <h3 className="text-3xl font-extrabold mb-5">
              Workforce Insight
            </h3>

            <p className="text-gray-300 text-lg leading-relaxed">
              HR teams can observe broader organizational patterns, enabling
              informed discussions around policies, workload balance,
              and well-being.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RoleSection;
