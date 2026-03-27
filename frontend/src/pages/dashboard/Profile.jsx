import { useEffect, useState } from "react";
import DashboardLayout from "../../components/dashboard/DashboardLayout";
import axios from "axios";
import {
  User,
  Shield,
  Building2,
  Lock,
  Mail,
  Briefcase
} from "lucide-react";

const API = import.meta.env.VITE_API_URL;

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [name, setName] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const authHeader = {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  };

  useEffect(() => {
    axios.get(`${API}/api/users/me`, authHeader).then(res => {
      setProfile(res.data.data);
      setName(res.data.data.name);
    });
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await axios.put(
        `${API}/api/users/me`,
        {
          name,
          currentPassword: newPassword ? currentPassword : undefined,
          newPassword: newPassword || undefined
        },
        authHeader
      );
      alert("Profile updated successfully");
      setCurrentPassword("");
      setNewPassword("");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (!profile) return null;

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-100 p-6">

        {/* ================= HEADER ================= */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
            Account Settings
          </h1>
          <p className="text-slate-500 mt-2 max-w-xl">
            Manage your personal information, organization details and security preferences.
          </p>
        </div>

        {/* ================= PROFILE CARD ================= */}
        {/* ================= PROFILE HEADER (COMPACT) ================= */}
        <div className="relative overflow-hidden rounded-2xl shadow-lg mb-12 bg-[#0b1220] border border-slate-800">

        {/* Top Gradient Strip */}
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600" />

        <div className="relative px-8 py-5 flex items-center gap-5">
            {/* Avatar */}
            <div className="flex-shrink-0">
            <div className="w-14 h-14 rounded-full bg-[#0b1220]
                            flex items-center justify-center
                            text-lg font-bold text-indigo-400
                            ring-2 ring-indigo-500/50">
                {profile.name.charAt(0)}
            </div>
            </div>

            {/* Info */}
            <div className="flex-1">
            <h2 className="text-lg font-semibold text-white leading-tight">
                {profile.name}
            </h2>

            <p className="text-sm font-medium text-slate-300">
                {profile.email}
            </p>

            {/* Role */}
            <div className="mt-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full
                                text-xs font-semibold
                                bg-indigo-500/15 text-indigo-300
                                border border-indigo-500/30">
                <Briefcase size={12} />
                {profile.role}
                </span>
            </div>
            </div>
        </div>
        </div>


        {/* ================= FORM ================= */}
        <form onSubmit={submit} className="space-y-14 max-w-6xl">

          {/* ================= BASIC + ORG ================= */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">

            <GlassCard
              title="Personal Information"
              subtitle="Basic details associated with your account"
              icon={User}
            >
              <Input
                label="Full Name"
                icon={User}
                value={name}
                onChange={e => setName(e.target.value)}
              />

              <Input
                label="Email Address"
                icon={Mail}
                value={profile.email}
                disabled
              />
            </GlassCard>

            <GlassCard
              title="Organization"
              subtitle="Your role and reporting structure"
              icon={Building2}
            >
              <Input
                label="Role"
                icon={Briefcase}
                value={profile.role}
                disabled
              />

              <Input
                label="Department"
                icon={Building2}
                value={profile.department || "Not Assigned"}
                disabled
              />

              {profile.role === "EMPLOYEE" && (
                <Input
                  label="Manager"
                  icon={User}
                  value={profile.managerId?.name || "Not Assigned"}
                  disabled
                />
              )}
            </GlassCard>

          </div>

          {/* ================= SECURITY ================= */}
          <GlassCard
            title="Security"
            subtitle="Update your password to keep your account secure"
            icon={Shield}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Input
                label="Current Password"
                icon={Lock}
                type="password"
                placeholder="Enter current password"
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
              />

              <Input
                label="New Password"
                icon={Shield}
                type="password"
                placeholder="Leave blank to keep unchanged"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
              />
            </div>
          </GlassCard>

          {/* ================= ACTION ================= */}
          <div className="flex justify-end pt-8">
            <button
              disabled={saving}
              className="group relative inline-flex items-center gap-3 px-12 py-4 rounded-xl
                         bg-gradient-to-r from-indigo-600 to-violet-600
                         text-white font-semibold shadow-lg
                         hover:shadow-xl hover:scale-[1.02]
                         transition-all disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save Changes"}
            </button>
          </div>

        </form>
      </div>
    </DashboardLayout>
  );
};

/* ================= REUSABLE COMPONENTS ================= */

const GlassCard = ({ title, subtitle, icon: Icon, children }) => (
  <div className="rounded-2xl bg-white/70 backdrop-blur border border-slate-200 shadow-md p-8">
    <div className="mb-8">
      <h3 className="text-xl font-semibold text-slate-900 flex items-center gap-2">
        <Icon className="text-indigo-600" size={20} />
        {title}
      </h3>
      <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
    </div>
    <div className="space-y-6">{children}</div>
  </div>
);

const Input = ({ label, icon: Icon, ...props }) => (
  <div>
    <label className="block text-sm font-medium text-slate-700 mb-2">
      {label}
    </label>
    <div className="relative">
      <Icon
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        {...props}
        className="w-full pl-12 pr-4 py-3 rounded-xl
                   bg-white border border-slate-300
                   focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20
                   disabled:bg-slate-100 disabled:text-slate-500
                   transition"
      />
    </div>
  </div>
);

export default Profile;
