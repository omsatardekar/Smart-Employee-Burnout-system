import PublicNavbar from "./PublicNavbar";
import Footer from "./Footer";

const Contact = () => {
  return (
    <>
      <PublicNavbar />

      <section className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] bg-[size:40px_40px]"></div>

        <div className="relative max-w-7xl mx-auto px-8 pt-20 pb-24 text-center">
          <span className="inline-block mb-5 px-5 py-2 rounded-md bg-blue-500/10 text-blue-300 text-sm font-semibold">
            Contact & Support
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Let’s Talk About
            <span className="text-blue-400"> Workforce Health</span>
          </h1>

          <p className="text-blue-100 max-w-2xl mx-auto text-lg">
            Reach out for demos, academic discussions, implementation guidance,
            or collaboration opportunities.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-24">
        <div className="max-w-6xl mx-auto px-8 grid md:grid-cols-2 gap-16">

          <div>
            <h2 className="text-2xl font-extrabold mb-6 text-gray-900">
              Get in Touch
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Whether you are an organization interested in workforce analytics,
              an academic reviewer, or a collaborator exploring intelligent HR
              systems — we would be happy to connect.
            </p>

            <ul className="space-y-4 text-gray-700">
              <li>Platform demos & walkthroughs</li>
              <li>Academic project discussions</li>
              <li>Feature & architecture explanations</li>
              <li>Support and feedback</li>
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-10 shadow-xl border">
            <h3 className="text-xl font-bold mb-6 text-gray-900">
              Contact Information
            </h3>

            <div className="space-y-5 text-gray-700">
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">support@smartworkforce.ai</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-medium">+91 90000 00000</p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Location</p>
                <p className="font-medium">India</p>
              </div>
            </div>

            <div className="mt-8 text-sm text-gray-500">
              We typically respond within 24–48 hours.
            </div>
          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
