
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronRight,
  CircleCheck,
  ClipboardCheck,
  Kanban,
  LayoutDashboard,
  MessageSquare,
  ShieldCheck,
  Users,
  Zap,
  Menu,
  X,
  Building2,
  CheckCircle2,
  Clock3,
  Target,
  Sparkles,
} from "lucide-react";

const LandingPage = () => {
  const [mobileMenu, setMobileMenu] = useState(false);
  const nav = useNavigate();

  const goToLogin = () => {
    nav("/login");
    setMobileMenu(false);
  };

  const features = [
    {
      icon: LayoutDashboard,
      title: "Role-Based Dashboards",
      description:
        "Separate dashboards for owners, admins and employees with tools based on their responsibilities.",
    },
    {
      icon: Users,
      title: "Team Management",
      description:
        "Create teams, manage employees and organize responsibilities within your organization.",
    },
    {
      icon: ClipboardCheck,
      title: "Smart Task Management",
      description:
        "Create tasks, assign employees, set priorities and keep track of daily work.",
    },
    {
      icon: Kanban,
      title: "Progress Tracking",
      description:
        "Monitor pending, in-progress and completed tasks with a clear workflow.",
    },
    {
      icon: MessageSquare,
      title: "Team Communication",
      description:
        "Communicate with authorized team members through an integrated chat system.",
    },
    {
      icon: Zap,
      title: "Real-Time Collaboration",
      description:
        "Stay connected through real-time messaging using Socket.IO.",
    },
  ];

  const workflow = [
    {
      number: "01",
      title: "Create Organization",
      description:
        "The owner creates and manages organizations.",
      icon: Building2,
    },
    {
      number: "02",
      title: "Assign Administrators",
      description:
        "The owner creates administrators to manage each organization.",
      icon: ShieldCheck,
    },
    {
      number: "03",
      title: "Build Teams",
      description:
        "Admins create teams and add employees to their organization.",
      icon: Users,
    },
    {
      number: "04",
      title: "Manage & Track Work",
      description:
        "Admins assign tasks while employees update their progress.",
      icon: Target,
    },
  ];

  return (
    <div className="min-h-screen bg-[#080F25] text-white font-sans">

      {/* NAVBAR */}

      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[#080F25]/90 backdrop-blur-xl">

        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-[76px] flex items-center justify-between">

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3"
          >
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <span className="text-2xl font-black text-white">T</span>
            </div>

            <div className="text-left">
              <h2 className="text-xl font-bold tracking-wide">
                TeamFlow
              </h2>
              <p className="text-[10px] tracking-[2px] text-blue-300 uppercase">
                Management Platform
              </p>
            </div>
          </button>

          {/* Desktop Navigation */}

          <div className="hidden md:flex items-center gap-9">

            {["features", "workflow", "access"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="text-sm text-slate-300 hover:text-cyan-300 transition capitalize"
              >
                {item === "access" ? "Access Control" : item}
              </a>
            ))}

          </div>

          <div className="hidden md:flex items-center gap-4">

            <button
              onClick={goToLogin}
              className="text-sm font-semibold text-slate-300 hover:text-white transition"
            >
              Sign In
            </button>

            <button
              onClick={goToLogin}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-5 py-3 rounded-xl text-sm font-semibold transition shadow-lg shadow-blue-600/20"
            >
              Get Started
              <ArrowRight size={16} />
            </button>

          </div>

          {/* Mobile Menu */}

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
          >
            {mobileMenu ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>

        {mobileMenu && (
          <div className="md:hidden bg-[#101C38] border-t border-white/10 p-6 space-y-5">

            {["features", "workflow", "access"].map((item) => (
              <a
                key={item}
                href={`#${item}`}
                onClick={() => setMobileMenu(false)}
                className="block text-sm text-slate-300 capitalize"
              >
                {item === "access" ? "Access Control" : item}
              </a>
            ))}

            <button
              onClick={goToLogin}
              className="w-full bg-blue-600 py-3 rounded-xl font-semibold"
            >
              Sign In / Get Started
            </button>

          </div>
        )}

      </nav>

      <main>

        {/* HERO SECTION */}

        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">

          {/* Background Effects */}

          <div className="absolute top-10 left-1/4 w-96 h-96 bg-blue-600/20 blur-[140px] rounded-full pointer-events-none" />

          <div className="absolute right-0 top-40 w-96 h-96 bg-cyan-500/10 blur-[130px] rounded-full pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">

            {/* Left Content */}

            <div>

              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 mb-8">

                <Sparkles size={15} className="text-cyan-300" />

                <span className="text-xs sm:text-sm text-blue-200 font-medium">
                  One Platform. Every Team.
                </span>

                <ChevronRight size={15} className="text-blue-300" />

              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.12] tracking-tight">

                Manage Teams.
                <br />

                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-300 bg-clip-text text-transparent">
                  Simplify Work.
                </span>

                <br />

                Achieve More.

              </h1>

              <p className="mt-7 text-base sm:text-lg leading-8 text-slate-400 max-w-xl">

                Bring your entire organization together. Manage
                administrators, organize teams, assign tasks,
                monitor progress and communicate — all in one
                centralized workspace.

              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-4">

                <button
                  onClick={goToLogin}
                  className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-500 px-7 py-4 rounded-xl font-semibold shadow-xl shadow-blue-600/20 transition hover:-translate-y-1"
                >
                  Explore TeamFlow
                  <ArrowRight size={19} />
                </button>

                <a
                  href="#features"
                  className="flex items-center justify-center gap-2 border border-white/15 bg-white/5 hover:bg-white/10 px-7 py-4 rounded-xl font-semibold transition"
                >
                  Discover Features
                  <ChevronRight size={18} />
                </a>

              </div>

              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-400">

                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-cyan-400" />
                  Role-Based Access
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-cyan-400" />
                  Task Tracking
                </div>

                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-cyan-400" />
                  Team Collaboration
                </div>

              </div>

            </div>

            {/* Right Dashboard Preview */}

            <div className="relative">

              <div className="absolute -inset-5 bg-blue-500/10 blur-3xl rounded-full" />

              <div className="relative rounded-2xl border border-white/10 bg-[#111D37] shadow-2xl shadow-black/40 overflow-hidden">

                {/* Dashboard Header */}

                <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">

                  <div className="flex items-center gap-3">

                    <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center">
                      <LayoutDashboard size={18} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold">Team Dashboard</h3>
                      <p className="text-[10px] text-slate-400">
                        Organization Workspace
                      </p>
                    </div>

                  </div>

                  <div className="flex gap-1.5">
                    <div className="h-2.5 w-2.5 bg-red-400 rounded-full" />
                    <div className="h-2.5 w-2.5 bg-yellow-400 rounded-full" />
                    <div className="h-2.5 w-2.5 bg-green-400 rounded-full" />
                  </div>

                </div>

                <div className="p-5 sm:p-7">

                  <div className="mb-6">
                    <p className="text-xs text-slate-400">Overview</p>
                    <h3 className="text-xl font-bold mt-1">
                      Workspace Overview
                    </h3>
                  </div>

                  {/* Stats Cards - Illustrative UI */}

                  <div className="grid grid-cols-2 gap-3">

                    <div className="rounded-xl border border-blue-400/10 bg-blue-500/10 p-4">
                      <div className="flex justify-between items-center">
                        <Users size={20} className="text-blue-400" />
                        <span className="text-[10px] text-slate-400">Teams</span>
                      </div>
                      <h3 className="text-2xl font-bold mt-3">Teams</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Organized workforce
                      </p>
                    </div>

                    <div className="rounded-xl border border-cyan-400/10 bg-cyan-500/10 p-4">
                      <div className="flex justify-between items-center">
                        <ClipboardCheck size={20} className="text-cyan-400" />
                        <span className="text-[10px] text-slate-400">Tasks</span>
                      </div>
                      <h3 className="text-2xl font-bold mt-3">Tasks</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Work management
                      </p>
                    </div>

                  </div>

                  {/* Task Progress */}

                  <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-5">

                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-sm font-semibold">
                        Task Workflow
                      </h3>
                      <Kanban size={18} className="text-blue-400" />
                    </div>

                    <div className="space-y-4">

                      {[
                        {
                          title: "To Do",
                          color: "bg-slate-400",
                          width: "35%",
                        },
                        {
                          title: "In Progress",
                          color: "bg-blue-500",
                          width: "65%",
                        },
                        {
                          title: "Completed",
                          color: "bg-emerald-500",
                          width: "85%",
                        },
                      ].map((item) => (

                        <div key={item.title}>

                          <div className="flex justify-between text-xs mb-2">
                            <span className="text-slate-300">{item.title}</span>
                            <span className="text-slate-500">Workflow</span>
                          </div>

                          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className={`h-full ${item.color} rounded-full`}
                              style={{ width: item.width }}
                            />
                          </div>

                        </div>

                      ))}

                    </div>

                  </div>

                  {/* Bottom Info */}

                  <div className="mt-5 flex items-center justify-between rounded-xl bg-gradient-to-r from-blue-600/20 to-cyan-500/10 border border-blue-400/10 p-4">

                    <div className="flex items-center gap-3">
                      <MessageSquare size={20} className="text-cyan-300" />
                      <div>
                        <p className="text-xs font-semibold">
                          Team Communication
                        </p>
                        <p className="text-[10px] text-slate-400">
                          Stay connected with your team
                        </p>
                      </div>
                    </div>

                    <Zap size={19} className="text-cyan-300" />

                  </div>

                </div>

              </div>

              {/* Floating Label */}

              <div className="absolute -bottom-5 -left-3 sm:-left-8 bg-[#172747] border border-blue-400/20 rounded-xl p-4 shadow-xl flex items-center gap-3">

                <div className="h-10 w-10 rounded-lg bg-emerald-500/15 flex items-center justify-center">
                  <CircleCheck size={22} className="text-emerald-400" />
                </div>

                <div>
                  <p className="text-sm font-bold">Work Organized</p>
                  <p className="text-[10px] text-slate-400">
                    Everything in one workspace
                  </p>
                </div>

              </div>

            </div>

          </div>

        </section>

        {/* FEATURES */}

        <section
          id="features"
          className="scroll-mt-24 py-24 bg-[#0D1830] border-y border-white/5"
        >

          <div className="max-w-7xl mx-auto px-6 lg:px-8">

            <div className="text-center max-w-3xl mx-auto">

              <span className="text-sm font-bold tracking-[3px] text-cyan-400">
                POWERFUL FEATURES
              </span>

              <h2 className="mt-5 text-3xl sm:text-5xl font-bold leading-tight">
                Everything your team needs.
                <span className="block text-slate-400">
                  Nothing gets lost.
                </span>
              </h2>

              <p className="mt-6 text-slate-400 leading-8">
                A centralized platform designed to simplify
                organization management and improve team
                collaboration.
              </p>

            </div>

            <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

              {features.map((feature, index) => {

                const Icon = feature.icon;

                return (

                  <div
                    key={feature.title}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#14213D] p-7 transition duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-xl hover:shadow-blue-950/40"
                  >

                    <div className="absolute -right-10 -top-10 h-32 w-32 bg-blue-500/10 blur-3xl rounded-full group-hover:bg-cyan-400/20 transition" />

                    <div className="relative">

                      <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-400/10 border border-blue-400/20 flex items-center justify-center group-hover:from-blue-600 group-hover:to-cyan-500 transition duration-300">

                        <Icon
                          size={25}
                          className="text-cyan-300 group-hover:text-white transition"
                        />

                      </div>

                      <h3 className="mt-7 text-xl font-bold">
                        {feature.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-400">
                        {feature.description}
                      </p>

                      <div className="mt-6 flex items-center gap-2 text-sm text-blue-300 font-semibold">
                        Built for productivity
                        <ArrowRight size={15} />
                      </div>

                    </div>

                  </div>

                );

              })}

            </div>

          </div>

        </section>

        {/* WORKFLOW */}

        <section
          id="workflow"
          className="scroll-mt-24 py-24"
        >

          <div className="max-w-7xl mx-auto px-6 lg:px-8">

            <div className="grid lg:grid-cols-2 gap-16 items-center">

              <div>

                <span className="text-sm font-bold tracking-[3px] text-cyan-400">
                  HOW TEAMFLOW WORKS
                </span>

                <h2 className="mt-5 text-3xl sm:text-5xl font-bold leading-tight">
                  From organization setup
                  <span className="block text-blue-400">
                    to task completion.
                  </span>
                </h2>

                <p className="mt-7 text-slate-400 leading-8 text-lg">
                  TeamFlow follows a structured hierarchy.
                  Every role has clear responsibilities,
                  helping organizations maintain control
                  and manage their daily operations.
                </p>

                <button
                  onClick={goToLogin}
                  className="mt-8 inline-flex items-center gap-3 rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-3.5 font-semibold transition"
                >
                  Enter Your Workspace
                  <ArrowRight size={18} />
                </button>

              </div>

              <div className="relative">

                <div className="absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-blue-400 via-cyan-400 to-emerald-400/30" />

                <div className="space-y-5">

                  {workflow.map((step) => {

                    const Icon = step.icon;

                    return (

                      <div
                        key={step.number}
                        className="relative flex gap-5 items-start rounded-2xl border border-white/10 bg-[#111D37] p-5 sm:p-6 hover:border-blue-400/30 transition"
                      >

                        <div className="relative z-10 h-12 w-12 shrink-0 rounded-xl bg-[#1B3560] border border-blue-400/20 flex items-center justify-center">
                          <Icon size={22} className="text-cyan-300" />
                        </div>

                        <div className="flex-1">
                          <div className="text-xs text-blue-400 font-bold tracking-widest mb-2">
                            STEP {step.number}
                          </div>

                          <h3 className="text-lg font-bold">
                            {step.title}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-slate-400">
                            {step.description}
                          </p>
                        </div>

                        <ChevronRight size={19} className="text-slate-500 mt-3" />

                      </div>

                    );

                  })}

                </div>

              </div>

            </div>

          </div>

        </section>

        {/* ACCESS CONTROL */}

        <section
          id="access"
          className="scroll-mt-24 py-24 bg-[#0D1830] border-y border-white/5"
        >

          <div className="max-w-7xl mx-auto px-6 lg:px-8">

            <div className="text-center max-w-3xl mx-auto">

              <span className="text-sm font-bold tracking-[3px] text-cyan-400">
                ROLE-BASED ACCESS
              </span>

              <h2 className="mt-5 text-3xl sm:text-5xl font-bold">
                One organization.
                <span className="block text-slate-400">
                  Three levels of responsibility.
                </span>
              </h2>

              <p className="mt-6 text-slate-400 leading-8">
                Each role gets access to the functionality
                required for its responsibilities.
              </p>

            </div>

            <div className="mt-16 grid md:grid-cols-3 gap-6">

              <RoleCard
                role="OWNER"
                title="Platform Owner"
                description="Manage organizations and administrator access."
                icon={Building2}
                items={[
                  "Create organizations",
                  "Manage organizations",
                  "Create administrators",
                ]}
                color="blue"
              />

              <RoleCard
                role="ADMIN"
                title="Organization Admin"
                description="Manage employees, teams and daily operations."
                icon={ShieldCheck}
                items={[
                  "Create and manage teams",
                  "Add and manage employees",
                  "Create and assign tasks",
                  "Monitor task progress",
                ]}
                color="cyan"
              />

              <RoleCard
                role="EMPLOYEE"
                title="Team Member"
                description="Focus on assigned work and collaboration."
                icon={Users}
                items={[
                  "View assigned tasks",
                  "Update task status",
                  "Access team chat",
                ]}
                color="emerald"
              />

            </div>

          </div>

        </section>

        {/* CTA */}

        <section className="py-24 px-6">

          <div className="relative max-w-7xl mx-auto overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-[#143D78] via-[#12356A] to-[#0D1C39] p-10 sm:p-16 text-center">

            <div className="absolute -top-32 -left-20 w-96 h-96 bg-blue-400/20 rounded-full blur-[100px]" />

            <div className="absolute -bottom-40 -right-10 w-96 h-96 bg-cyan-400/15 rounded-full blur-[100px]" />

            <div className="relative z-10">

              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 px-4 py-2 rounded-full text-sm text-cyan-200">
                <Sparkles size={15} />
                Work Better Together
              </div>

              <h2 className="mt-7 text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Bring your entire team
                <span className="block text-cyan-300">
                  into one workspace.
                </span>
              </h2>

              <p className="mt-6 max-w-2xl mx-auto text-blue-100/80 leading-8">
                Organize your people, simplify your workflow
                and keep your organization moving forward
                with TeamFlow.
              </p>

              <button
                onClick={goToLogin}
                className="mt-9 inline-flex items-center gap-3 bg-white text-blue-900 hover:bg-cyan-50 px-8 py-4 rounded-xl font-bold shadow-xl transition hover:-translate-y-1"
              >
                Get Started
                <ArrowRight size={19} />
              </button>

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="border-t border-white/10 bg-[#060B18]">

        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10">

          <div className="flex flex-col md:flex-row justify-between items-center gap-7">

            <div className="flex items-center gap-3">

              <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <span className="font-black text-xl">T</span>
              </div>

              <div>
                <h3 className="font-bold text-lg">TeamFlow</h3>
                <p className="text-xs text-slate-500">
                  Management Application
                </p>
              </div>

            </div>

            <div className="flex flex-wrap justify-center gap-7 text-sm text-slate-400">

              <a href="#features" className="hover:text-cyan-300 transition">
                Features
              </a>

              <a href="#workflow" className="hover:text-cyan-300 transition">
                Workflow
              </a>

              <a href="#access" className="hover:text-cyan-300 transition">
                Access Control
              </a>

              <button onClick={goToLogin} className="hover:text-cyan-300 transition">
                Sign In
              </button>

            </div>

          </div>

          <div className="border-t border-white/10 mt-9 pt-7 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">

            <p>
              © {new Date().getFullYear()} TeamFlow. All rights reserved.
            </p>

            <p>
              Built for better teamwork and productivity.
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
};


/* ROLE CARD COMPONENT */

const RoleCard = ({
  role,
  title,
  description,
  icon: Icon,
  items,
  color,
}) => {

  const colors = {
    blue: "text-blue-400 bg-blue-500/10 border-blue-400/20",
    cyan: "text-cyan-400 bg-cyan-500/10 border-cyan-400/20",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-400/20",
  };

  return (

    <div className="group rounded-2xl border border-white/10 bg-[#14213D] p-7 hover:-translate-y-2 hover:border-blue-400/30 transition duration-300">

      <div className="flex justify-between items-center">

        <span className="text-xs font-bold tracking-widest text-slate-400">
          {role}
        </span>

        <ShieldCheck size={19} className="text-slate-500" />

      </div>

      <div className={`mt-6 h-14 w-14 rounded-2xl border flex items-center justify-center ${colors[color]}`}>
        <Icon size={26} />
      </div>

      <h3 className="mt-6 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-3 text-sm leading-7 text-slate-400 min-h-[70px]">
        {description}
      </p>

      <div className="border-t border-white/10 mt-6 pt-6 space-y-4">

        {items.map((item) => (

          <div key={item} className="flex items-center gap-3">

            <div className="h-5 w-5 shrink-0 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <Check size={13} className="text-emerald-400" />
            </div>

            <span className="text-sm text-slate-300">
              {item}
            </span>

          </div>

        ))}

      </div>

    </div>

  );
};

export default LandingPage;
