import { useState } from "react";
import DashboardLayout from "../../../components/dashboard/DashboardLayout";
import { CheckCircle2, Clock2, AlertCircle } from "lucide-react";

const ThresholdSettings = () => {
  const [settings, setSettings] = useState({
    lowRisk: 40,
    mediumRisk: 70,
    maxWeeklyHours: 45,
    alertAfterDays: 5,
    stressThreshold: 7,
    satisfactionThreshold: 4
  });

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: Number(e.target.value)
    });
  };

  const saveSettings = () => {
    alert("Threshold settings saved successfully");
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-extrabold mb-3 text-gray-900">
          Burnout Threshold & Policy Settings
        </h1>

        <p className="text-gray-600 mb-10 max-w-xl">
          Configure how workload, burnout score, and employee feedback influence risk classification.
        </p>

        {/* Threshold Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <ThresholdCard
            title="Low Risk Threshold"
            desc="Burnout scores below this value are considered safe."
            name="lowRisk"
            value={settings.lowRisk}
            color="green"
            onChange={handleChange}
            gradient="from-green-400 to-green-600"
            icon={<CheckCircle2 className="w-6 h-6 text-green-100" />}
          />

          <ThresholdCard
            title="Medium Risk Threshold"
            desc="Scores above this require manager intervention."
            name="mediumRisk"
            value={settings.mediumRisk}
            color="yellow"
            onChange={handleChange}
            gradient="from-yellow-400 to-yellow-600"
            icon={<AlertCircle className="w-6 h-6 text-yellow-100" />}
          />

          <ThresholdCard
            title="Maximum Weekly Hours"
            desc="Exceeding this may increase burnout risk."
            name="maxWeeklyHours"
            value={settings.maxWeeklyHours}
            color="red"
            onChange={handleChange}
            gradient="from-red-400 to-red-600"
            icon={<Clock2 className="w-6 h-6 text-red-100" />}
          />

          <ThresholdCard
            title="Alert Trigger Window (Days)"
            desc="Continuous high-risk days before HR alert."
            name="alertAfterDays"
            value={settings.alertAfterDays}
            color="blue"
            onChange={handleChange}
            gradient="from-blue-400 to-blue-600"
            icon={<Clock2 className="w-6 h-6 text-blue-100" />}
          />

          <ThresholdCard
            title="Stress Level Threshold"
            desc="Self-reported stress above this contributes to risk."
            name="stressThreshold"
            value={settings.stressThreshold}
            color="purple"
            onChange={handleChange}
            gradient="from-purple-400 to-purple-600"
            icon={<AlertCircle className="w-6 h-6 text-purple-100" />}
          />

          <ThresholdCard
            title="Job Satisfaction Threshold"
            desc="Low satisfaction can override workload-based safety."
            name="satisfactionThreshold"
            value={settings.satisfactionThreshold}
            color="indigo"
            onChange={handleChange}
            gradient="from-indigo-400 to-indigo-600"
            icon={<CheckCircle2 className="w-6 h-6 text-indigo-100" />}
          />
        </div>

        {/* Summary */}
        <div className="bg-gray-50 p-8 rounded-2xl shadow-md border border-gray-200 mb-8">
          <h3 className="text-xl font-semibold mb-5 text-gray-900">
            Burnout Risk Evaluation Logic
          </h3>

          <ul className="list-disc list-inside space-y-2 text-gray-700 text-lg leading-relaxed max-w-2xl">
            <li>Burnout score below <span className="font-bold text-green-600">{settings.lowRisk}%</span> is low risk.</li>
            <li>Scores above <span className="font-bold text-yellow-600">{settings.mediumRisk}%</span> require intervention.</li>
            <li>Weekly hours above <span className="font-bold text-red-600">{settings.maxWeeklyHours}</span> increase risk.</li>
            <li>Stress above <span className="font-bold text-purple-600">{settings.stressThreshold}</span> elevates risk level.</li>
            <li>Low satisfaction can override otherwise safe workloads.</li>
            <li>Alerts trigger after <span className="font-bold text-blue-600">{settings.alertAfterDays}</span> consecutive high-risk days.</li>
          </ul>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            onClick={saveSettings}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 text-white font-semibold px-8 py-3 rounded-3xl shadow-lg transition-transform active:scale-95"
          >
            Save Settings
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
};

const ThresholdCard = ({
  title,
  desc,
  name,
  value,
  onChange,
  color,
  gradient,
  icon
}) => (
  <div
    className={`relative rounded-2xl shadow-lg p-6 text-white bg-gradient-to-br ${gradient} hover:scale-[1.03] transition-transform cursor-pointer`}
  >
    <div className="flex items-center mb-3 gap-3">
      <div className="bg-white bg-opacity-20 rounded-full p-2 flex items-center justify-center">
        {icon}
      </div>
      <h3 className="text-lg font-semibold">{title}</h3>
    </div>
    <p className="text-white/90 mb-5 text-sm">{desc}</p>
    <input
      type="number"
      name={name}
      value={value}
      onChange={onChange}
      className="w-full rounded-md px-4 py-2 font-semibold text-gray-900 focus:outline-none focus:ring-4 focus:ring-white focus:ring-opacity-80 shadow-inner"
      min={0}
    />
  </div>
);

export default ThresholdSettings;
