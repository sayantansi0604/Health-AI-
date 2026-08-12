import React from "react";

function Header({ onToggle }) {
  return (
    <header className="sticky top-0 z-30 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="flex h-[72px] items-center justify-between px-5 sm:px-6 lg:px-8">

        {/* Left Section */}
        <div className="flex items-center gap-4">

          {/* Mobile Menu Button */}
          <button
            onClick={onToggle}
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              text-xl
              text-slate-600
              transition-all
              hover:bg-slate-100
              hover:text-emerald-700
              active:scale-95
              md:hidden
            "
            aria-label="Toggle sidebar"
          >
            ☰
          </button>

          {/* Breadcrumb */}
          <div className="flex items-center gap-3">

            {/* Icon */}
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-xl ring-1 ring-emerald-100">
              🏥
            </div>

            <div className="hidden h-6 w-px bg-slate-200 sm:block" />

            <div className="flex items-center gap-2 text-sm">
              <span className="hidden text-slate-400 sm:inline">
                HealthAI
              </span>

              <span className="hidden text-slate-300 sm:inline">
                /
              </span>

              <span className="font-semibold text-slate-700">
                Health AI Dashboard
              </span>
            </div>

          </div>

        </div>

        {/* Right Section */}
        <div className="flex items-center">

          <div className="
            flex
            items-center
            gap-2.5
            rounded-full
            border
            border-emerald-100
            bg-emerald-50/60
            px-3.5
            py-2
          ">

            {/* Status Dot */}
            <span className="relative flex h-2.5 w-2.5">

              <span className="
                absolute
                inline-flex
                h-full
                w-full
                animate-ping
                rounded-full
                bg-emerald-400
                opacity-60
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

            <span className="text-xs font-semibold tracking-wide text-emerald-700 sm:text-sm">
              System Online
            </span>

          </div>

        </div>

      </div>
    </header>
  );
}

export default Header;