function Sidebar({ isOpen, onClose, activeTab, setActiveTab }) {
  // AI Modules
  const navItems = [
    {
      id: "report-analyzer",
      label: "Medical Report Analyzer",
      icon: "📄",
    },
    {
      id: "ask-report",
      label: "Ask About Your Report",
      icon: "💬",
    },
    {
      id: "symptom-checker",
      label: "Symptom Checker",
      icon: "🩺",
    },
    {
      id: "disease-info",
      label: "Disease Information",
      icon: "📚",
    },
  ];

  const handleTabClick = (id) => {
    setActiveTab(id);

    // Auto-close drawer on mobile
    if (isOpen) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onClose}
          className="
            fixed
            inset-0
            z-40
            bg-slate-900/40
            backdrop-blur-[2px]
            md:hidden
          "
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          min-h-screen
          w-[280px]
          shrink-0
          border-r
          border-slate-200/80
          bg-white
          px-4
          py-5
          md:static
          md:flex
          ${
            isOpen
              ? "fixed inset-y-0 left-0 z-50 flex shadow-2xl"
              : "hidden"
          }
        `}
      >
        <div className="flex w-full flex-col">

          {/* ================= BRAND ================= */}
          <div className="flex items-center justify-between px-2">

            <div className="flex items-center gap-3">

              {/* Logo */}
              <div className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-gradient-to-br
                from-emerald-500
                to-teal-600
                text-xl
                shadow-lg
                shadow-emerald-500/20
              ">
                🩺
              </div>

              {/* Brand Text */}
              <div>
                <h1 className="text-lg font-bold tracking-tight text-slate-800">
                  HealthAI
                </h1>

                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-600">
                  Clinical Suite
                </p>
              </div>

            </div>

            {/* Mobile Close Button */}
            <button
              onClick={onClose}
              aria-label="Close sidebar"
              className="
                flex
                h-9
                w-9
                items-center
                justify-center
                rounded-xl
                text-lg
                text-slate-400
                transition-all
                hover:bg-slate-100
                hover:text-slate-700
                active:scale-95
                md:hidden
              "
            >
              ✕
            </button>

          </div>

          {/* Divider */}
          <div className="my-7 h-px bg-slate-100" />

          {/* ================= NAVIGATION ================= */}
          <div className="flex-1">

            {/* Section Title */}
            <div className="mb-3 flex items-center justify-between px-3">

              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                AI Modules
              </p>

              <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600">
                {navItems.length}
              </span>

            </div>

            {/* Navigation Items */}
            <nav className="space-y-2">

              {navItems.map((item) => {
                const isActive = activeTab === item.id;

                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`
                      group
                      relative
                      flex
                      w-full
                      items-center
                      gap-3
                      rounded-xl
                      px-3
                      py-3
                      text-left
                      text-sm
                      transition-all
                      duration-200
                      ${
                        isActive
                          ? `
                            bg-gradient-to-r
                            from-emerald-50
                            to-teal-50/60
                            font-semibold
                            text-emerald-700
                            shadow-sm
                            ring-1
                            ring-emerald-100
                          `
                          : `
                            font-medium
                            text-slate-600
                            hover:bg-slate-50
                            hover:text-slate-900
                          `
                      }
                    `}
                  >

                    {/* Active Indicator */}
                    {isActive && (
                      <span className="
                        absolute
                        left-0
                        h-6
                        w-1
                        rounded-r-full
                        bg-emerald-500
                      " />
                    )}

                    {/* Icon Container */}
                    <span
                      className={`
                        flex
                        h-9
                        w-9
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        text-base
                        transition-all
                        duration-200
                        ${
                          isActive
                            ? "bg-white shadow-sm"
                            : "bg-slate-50 group-hover:bg-white group-hover:shadow-sm"
                        }
                      `}
                    >
                      {item.icon}
                    </span>

                    {/* Label */}
                    <span className="flex-1">
                      {item.label}
                    </span>

                    {/* Active Arrow */}
                    {isActive && (
                      <span className="text-base text-emerald-500">
                        ›
                      </span>
                    )}

                  </button>
                );
              })}

            </nav>

          </div>

          {/* ================= SIDEBAR FOOTER ================= */}
          <div className="mt-8 border-t border-slate-100 pt-5">

            <div className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-emerald-100
              bg-gradient-to-br
              from-emerald-50/70
              to-white
              px-3
              py-3
            ">

              <div className="
                flex
                h-9
                w-9
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-emerald-100
              ">
                <span className="relative flex h-2.5 w-2.5">

                  <span className="
                    absolute
                    inline-flex
                    h-full
                    w-full
                    animate-ping
                    rounded-full
                    bg-emerald-400
                    opacity-70
                  " />

                  <span className="
                    relative
                    inline-flex
                    h-2.5
                    w-2.5
                    rounded-full
                    bg-emerald-500
                  " />

                </span>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700">
                  AI Services
                </p>

                <p className="mt-0.5 text-[11px] text-emerald-600">
                  All systems operational
                </p>
              </div>

            </div>

          </div>

        </div>
      </aside>
    </>
  );
}

export default Sidebar;