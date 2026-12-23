import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiGlobe,
  FiUsers,
  FiWifi,
  FiMessageCircle,
  FiCheckSquare,
  FiBarChart2,
  FiPenTool,
  FiTarget,
  FiArrowRight,
  FiPlay,
  FiLogIn,
  FiUserPlus,
  FiZap,
  FiLayers,
  FiActivity,
} from 'react-icons/fi';
import { ambientVariants } from '../animations/ambientVariants';

/* ---------------------------------------------------------------------------
 * Virtua Workspace — Public Landing Page
 * Self-contained presentational page. No auth, socket, store or API coupling.
 * Reuses the existing cinematic design language (violet / fuchsia / cyan).
 * ------------------------------------------------------------------------- */

const EASE = [0.22, 1, 0.36, 1];

const FEATURES = [
  {
    icon: FiGlobe,
    title: 'Immersive Virtual Office',
    desc: 'A fullscreen, explorable office rendered in real time — work areas, meeting rooms and breakout spaces you actually walk through.',
  },
  {
    icon: FiUsers,
    title: 'Real-Time Multiplayer',
    desc: 'See your teammates move around the office live. Presence and movement stay in sync across everyone in the room.',
  },
  {
    icon: FiWifi,
    title: 'Proximity Interactions',
    desc: 'Intentional space, not noise. Walk up to a colleague and the workspace recognises you are near and opens the interaction.',
  },
  {
    icon: FiMessageCircle,
    title: 'Contextual Chat',
    desc: 'Talk to whoever is nearby, or open a direct conversation — conversations stay attached to where they happen.',
  },
  {
    icon: FiCheckSquare,
    title: 'Task Management',
    desc: 'Create, assign and track work without leaving the office. Your board lives beside the space you collaborate in.',
  },
  {
    icon: FiBarChart2,
    title: 'Productivity Insights',
    desc: 'Focus sessions, interaction patterns and work history turn everyday movement into clear, reviewable insight.',
  },
  {
    icon: FiPenTool,
    title: 'Shared Whiteboard',
    desc: 'A live canvas for sketching ideas together — changes appear instantly for everyone in the workspace.',
  },
  {
    icon: FiTarget,
    title: 'Focus Mode',
    desc: 'Signal deep work. Focus state is visible to the room so teammates know when not to interrupt.',
  },
];

const STEPS = [
  {
    icon: FiLogIn,
    step: '01',
    title: 'Enter the workspace',
    desc: 'Create your account and step into the office. Access is role-aware — employees, leads and admins each see the right surfaces.',
  },
  {
    icon: FiUsers,
    step: '02',
    title: 'Move and meet',
    desc: 'Navigate the office with your avatar. Walk near a teammate and proximity brings the interaction into focus.',
  },
  {
    icon: FiActivity,
    step: '03',
    title: 'Collaborate and track',
    desc: 'Chat, share a whiteboard, manage tasks and review productivity insights — all from inside the same living space.',
  },
];

const AVATARS = [
  { name: 'Ava', x: '18%', y: '34%', delay: 0, color: 'from-violet-400 to-violet-600' },
  { name: 'Noah', x: '33%', y: '52%', delay: 1.1, color: 'from-cyan-300 to-cyan-500' },
  { name: 'Mira', x: '62%', y: '30%', delay: 0.6, color: 'from-fuchsia-400 to-fuchsia-600' },
  { name: 'Leo', x: '72%', y: '62%', delay: 1.7, color: 'from-emerald-300 to-emerald-500' },
];

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay, ease: EASE },
});

export default function Landing() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0F1117] text-[#E8EAF0] antialiased">
      <AmbientBackground reduceMotion={reduceMotion} />

      <div className="relative z-10">
        <NavBar />
        <Hero reduceMotion={reduceMotion} />
        <ProductShowcase reduceMotion={reduceMotion} />
        <Features />
        <HowItWorks />
        <FinalCTA />
        <Footer />
      </div>
    </div>
  );
}

/* ----------------------------- Ambient backdrop ---------------------------- */

function AmbientBackground({ reduceMotion }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Deep cinematic base */}
      <div className="absolute inset-0 bg-[#0F1117]" />

      {/* Radial stage lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_-10%,rgba(108,99,255,0.28),transparent_45%),radial-gradient(circle_at_85%_10%,rgba(0,212,170,0.16),transparent_40%),radial-gradient(circle_at_50%_120%,rgba(139,92,246,0.20),transparent_55%)]" />

      {/* Perspective grid floor */}
      <div
        className="absolute inset-x-0 bottom-0 h-[55vh] opacity-[0.18] [mask-image:linear-gradient(to_top,black,transparent)]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(139,92,246,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.35) 1px, transparent 1px)',
          backgroundSize: '54px 54px',
          transform: 'perspective(420px) rotateX(58deg)',
          transformOrigin: 'bottom',
        }}
      />

      {/* Floating light orbs */}
      {!reduceMotion && (
        <>
          <motion.div
            variants={ambientVariants.lightOrb}
            animate="animate"
            className="absolute left-[8%] top-[18%] h-72 w-72 rounded-full bg-violet-600/20 blur-[120px]"
          />
          <motion.div
            variants={ambientVariants.lightOrb}
            animate="animate"
            transition={{ delay: 2 }}
            className="absolute right-[6%] top-[42%] h-80 w-80 rounded-full bg-cyan-500/15 blur-[130px]"
          />
          <motion.div
            variants={ambientVariants.lightOrb}
            animate="animate"
            transition={{ delay: 4 }}
            className="absolute left-[42%] bottom-[8%] h-72 w-72 rounded-full bg-fuchsia-600/15 blur-[120px]"
          />
        </>
      )}

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_35%,rgba(0,0,0,0.55)_100%)]" />
    </div>
  );
}

/* --------------------------------- Navbar --------------------------------- */

function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#0F1117]/70 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link to="/" className="group flex items-center">
          <img
            src="/assets/logo-full.png"
            alt="Virtua Workspace"
            className="h-8 w-auto object-contain sm:h-9 lg:h-10"
          />
        </Link>

        <div className="hidden items-center gap-8 text-sm text-text-secondary md:flex">
          <a href="#product" className="transition-colors hover:text-white">Product</a>
          <a href="#features" className="transition-colors hover:text-white">Features</a>
          <a href="#how" className="transition-colors hover:text-white">How it works</a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="hidden rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/20 hover:bg-white/10 sm:inline-flex"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 shadow-lg shadow-violet-500/20 transition-transform hover:scale-[1.03]"
          >
            Get started
            <FiArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </nav>
    </header>
  );
}

/* ---------------------------------- Hero ---------------------------------- */

function Hero({ reduceMotion }) {
  return (
    <section className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 pb-24 pt-16 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:pt-24">
      {/* Copy */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-text-secondary backdrop-blur"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400/70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-cyan-400" />
          </span>
          Live virtual office · real-time multiplayer
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: EASE }}
          className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          Where collaboration
          <br />
          meets{' '}
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-300 bg-clip-text text-transparent">
            intelligent productivity
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.18, ease: EASE }}
          className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary sm:text-lg"
        >
          Virtua Workspace is a shared virtual office you move through with your team. Presence,
          proximity, chat, tasks and productivity insight come together in one living space — instead
          of a dozen disconnected tabs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: EASE }}
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <Link
            to="/register"
            className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-violet-500/25 transition-transform hover:scale-[1.03]"
          >
            Explore the workspace
            <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <a
            href="#product"
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/25 hover:bg-white/10"
          >
            <FiPlay className="h-4 w-4 text-cyan-300" />
            Watch product tour
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-text-secondary"
        >
          {[
            { icon: FiZap, label: 'Real-time by design' },
            { icon: FiLayers, label: 'Spatial, not a dashboard' },
            { icon: FiTarget, label: 'Focus-aware' },
          ].map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-2">
              <Icon className="h-3.5 w-3.5 text-violet-300" />
              {label}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Central visual — spatial office */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: EASE }}
        className="relative"
      >
        <OfficeVisual reduceMotion={reduceMotion} />
      </motion.div>
    </section>
  );
}

/* ------------------------- Hero office visualization ----------------------- */

function OfficeVisual({ reduceMotion }) {
  return (
    <div className="relative rounded-3xl border border-white/10 bg-white/5 p-2 shadow-[0_40px_120px_rgba(0,0,0,0.6)] backdrop-blur-xl">
      {/* Glow frame */}
      <div className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-br from-violet-500/30 via-transparent to-cyan-400/25 opacity-60 blur-sm" />

      <div className="relative overflow-hidden rounded-[20px] border border-white/10 bg-[#0B0E15]">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-white/8 bg-white/[0.03] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          <span className="ml-3 text-[11px] font-medium tracking-wide text-text-secondary">
            Virtua Workspace · Live Office
          </span>
          <span className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> 4 online
          </span>
        </div>

        {/* Office floor */}
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          {/* grid floor */}
          <div
            className="absolute inset-0 opacity-25 [mask-image:linear-gradient(to_top,black,transparent_75%)]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(139,92,246,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.4) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
              transform: 'perspective(340px) rotateX(52deg) scale(1.35)',
              transformOrigin: 'bottom',
            }}
          />
          {/* ambient light */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(108,99,255,0.22),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,212,170,0.16),transparent_55%)]" />

          {/* Room zones */}
          <div className="absolute left-[6%] top-[16%] h-[44%] w-[44%] rounded-2xl border border-violet-400/25 bg-violet-500/10 backdrop-blur-[1px]">
            <span className="absolute left-3 top-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
              Work Area
            </span>
          </div>
          <div className="absolute right-[7%] top-[12%] h-[36%] w-[33%] rounded-2xl border border-cyan-400/25 bg-cyan-400/10 backdrop-blur-[1px]">
            <span className="absolute left-3 top-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
              Meeting Room
            </span>
          </div>
          <div className="absolute bottom-[12%] right-[13%] h-[32%] w-[40%] rounded-2xl border border-fuchsia-400/25 bg-fuchsia-500/10 backdrop-blur-[1px]">
            <span className="absolute left-3 top-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/70">
              Chill Zone
            </span>
          </div>

          {/* Avatars */}
          {AVATARS.map((a) => (
            <motion.div
              key={a.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: a.x, top: a.y }}
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 4 + a.delay, repeat: Infinity, ease: 'easeInOut', delay: a.delay }}
            >
              {/* proximity ring */}
              <span className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
              <div className="relative flex flex-col items-center">
                <div className={`h-8 w-8 rounded-full bg-gradient-to-br ${a.color} shadow-lg ring-2 ring-white/20`} />
                <span className="mt-1.5 rounded-md bg-black/50 px-1.5 py-0.5 text-[9px] font-medium text-white/85 backdrop-blur">
                  {a.name}
                </span>
              </div>
            </motion.div>
          ))}

          {/* Minimap */}
          <div className="absolute right-3 top-3 h-16 w-24 rounded-lg border border-white/10 bg-black/40 p-1.5 backdrop-blur">
            <div className="relative h-full w-full rounded bg-white/[0.04]">
              <span className="absolute left-[14%] top-[18%] h-1.5 w-1.5 rounded-full bg-violet-400" />
              <span className="absolute left-[55%] top-[30%] h-1.5 w-1.5 rounded-full bg-cyan-300" />
              <span className="absolute left-[35%] top-[62%] h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
              <span className="absolute right-[18%] bottom-[16%] h-1.5 w-1.5 rounded-full bg-emerald-300" />
            </div>
          </div>
        </div>

        {/* HUD strip */}
        <div className="flex items-center justify-between gap-3 border-t border-white/8 bg-white/[0.03] px-4 py-2.5 text-[10px] text-text-secondary">
          <span className="inline-flex items-center gap-1.5">
            <FiMessageCircle className="h-3.5 w-3.5 text-cyan-300" /> Nearby: Ava
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FiCheckSquare className="h-3.5 w-3.5 text-violet-300" /> 6 tasks active
          </span>
          <span className="inline-flex items-center gap-1.5">
            <FiBarChart2 className="h-3.5 w-3.5 text-fuchsia-300" /> Focus 82%
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Product showcase ---------------------------- */

function ProductShowcase({ reduceMotion }) {
  return (
    <section id="product" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
      <motion.div {...reveal()} className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/80">
          The product
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          One office. Everything your team does, in context.
        </h2>
        <p className="mt-4 text-text-secondary">
          The office is the interface. Movement, presence and proximity become the way work finds
          people — with tasks, chat and insight always within reach.
        </p>
      </motion.div>

      <motion.div {...reveal(0.1)} className="relative mt-10">
        <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          {/* Main app frame — conceptual rendering of the workspace UI */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B0E15]/80 p-2 shadow-2xl backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-[18px] border border-white/10">
              <div className="flex items-center justify-between border-b border-white/8 bg-white/[0.03] px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <img src="/assets/logo.png" alt="" className="h-5 w-5 rounded object-contain" />
                  <span className="text-[11px] font-medium text-white/80">Workspace</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-text-secondary">
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5">Task board</span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5">Whiteboard</span>
                  <span className="rounded-md border border-violet-400/30 bg-violet-500/15 px-2 py-0.5 text-violet-200">
                    Focus
                  </span>
                </div>
              </div>

              {/* Office + panels */}
              <div className="relative grid grid-cols-1 sm:grid-cols-[1.7fr_1fr]">
                <div className="relative min-h-[300px] overflow-hidden bg-[#080A10]">
                  <div
                    className="absolute inset-0 opacity-25 [mask-image:linear-gradient(to_top,black,transparent_80%)]"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(139,92,246,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.35) 1px, transparent 1px)',
                      backgroundSize: '30px 30px',
                      transform: 'perspective(320px) rotateX(50deg) scale(1.4)',
                      transformOrigin: 'bottom',
                    }}
                  />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_30%,rgba(108,99,255,0.25),transparent_55%)]" />

                  {/* rooms */}
                  <div className="absolute left-[8%] top-[14%] h-[46%] w-[40%] rounded-xl border border-violet-400/20 bg-violet-500/8" />
                  <div className="absolute right-[9%] top-[18%] h-[34%] w-[30%] rounded-xl border border-cyan-400/20 bg-cyan-400/8" />
                  <div className="absolute bottom-[14%] right-[22%] h-[26%] w-[34%] rounded-xl border border-fuchsia-400/20 bg-fuchsia-500/8" />

                  {/* avatars */}
                  {[
                    { x: '24%', y: '38%', c: 'from-violet-400 to-violet-600', n: 'Ava' },
                    { x: '40%', y: '58%', c: 'from-cyan-300 to-cyan-500', n: 'Noah' },
                    { x: '66%', y: '34%', c: 'from-fuchsia-400 to-fuchsia-600', n: 'Mira' },
                  ].map((a) => (
                    <motion.div
                      key={a.n}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: a.x, top: a.y }}
                      animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <div className={`h-7 w-7 rounded-full bg-gradient-to-br ${a.c} ring-2 ring-white/20`} />
                    </motion.div>
                  ))}

                  {/* nearby toast */}
                  <div className="absolute bottom-4 left-4 rounded-xl border border-white/10 bg-black/50 px-3 py-2 text-[11px] text-white/85 backdrop-blur">
                    <span className="text-cyan-300">●</span> Ava is nearby — press to talk
                  </div>
                </div>

                {/* Side panel */}
                <div className="space-y-3 border-t border-white/8 bg-white/[0.02] p-4 sm:border-l sm:border-t-0">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-secondary">
                    Nearby chat
                  </div>
                  <div className="space-y-2.5">
                    {[
                      { who: 'Ava', msg: 'Design review in 5?', me: false },
                      { who: 'You', msg: 'On my way to the meeting room', me: true },
                    ].map((m) => (
                      <div
                        key={m.msg}
                        className={`max-w-[92%] rounded-xl px-3 py-2 text-[11px] ${
                          m.me
                            ? 'ml-auto bg-gradient-to-r from-violet-500/25 to-cyan-400/20 text-white'
                            : 'bg-white/5 text-text-secondary'
                        }`}
                      >
                        <span className="block text-[9px] font-semibold text-white/50">{m.who}</span>
                        {m.msg}
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-white/8 pt-3">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-text-secondary">
                      Today
                    </div>
                    <div className="mt-2 space-y-2">
                      {[
                        { icon: FiCheckSquare, label: 'Sprint tasks', value: '3 / 5' },
                        { icon: FiBarChart2, label: 'Focus time', value: '4h 12m' },
                      ].map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex items-center justify-between text-[11px]">
                          <span className="inline-flex items-center gap-2 text-text-secondary">
                            <Icon className="h-3.5 w-3.5 text-violet-300" /> {label}
                          </span>
                          <span className="font-semibold text-white">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Side highlights */}
          <div className="grid gap-5">
            {[
              {
                icon: FiUsers,
                title: 'Presence you can feel',
                desc: 'Who is online, where they are and whether they are heads-down — visible at a glance.',
              },
              {
                icon: FiWifi,
                title: 'Proximity that means something',
                desc: 'Interaction starts when people are actually near each other, not when someone is pinged.',
              },
              {
                icon: FiBarChart2,
                title: 'Insight without surveillance',
                desc: 'Session and interaction data surface patterns for review — not for policing.',
              },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                {...reveal(0.12 * i)}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur transition-colors hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-cyan-400/20 text-violet-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-sm font-semibold text-white">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-text-secondary">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="mt-5 text-center text-[11px] text-text-secondary/70">
          Illustrative rendering of the Virtua Workspace interface. Actual screens will be added to the
          showcase soon.
        </p>
      </motion.div>
    </section>
  );
}

/* --------------------------------- Features -------------------------------- */

function Features() {
  return (
    <section id="features" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
      <motion.div {...reveal()} className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-violet-300/80">
          Capabilities
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          Built for teams that work together, in place
        </h2>
        <p className="mt-4 text-text-secondary">
          A focused set of real, connected features — each one designed to reduce the distance between
          people and the work in front of them.
        </p>
      </motion.div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, desc }, i) => (
          <motion.article
            key={title}
            {...reveal(0.05 * (i % 4))}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.06]"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-violet-500/10 opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100" />
            <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/20 to-cyan-400/15 text-violet-200">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-semibold text-white">{title}</h3>
            <p className="mt-2 text-[13px] leading-relaxed text-text-secondary">{desc}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------- How it works ------------------------------ */

function HowItWorks() {
  return (
    <section id="how" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20">
      <motion.div {...reveal()} className="mx-auto max-w-2xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300/80">
          How it works
        </span>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          From arrival to shared work, in three moves
        </h2>
      </motion.div>

      <div className="relative mt-12 grid gap-6 md:grid-cols-3">
        {/* connecting line */}
        <div className="pointer-events-none absolute left-[16%] right-[16%] top-[52px] hidden h-px bg-gradient-to-r from-violet-500/40 via-cyan-400/40 to-fuchsia-500/40 md:block" />

        {STEPS.map(({ icon: Icon, step, title, desc }, i) => (
          <motion.div
            key={step}
            {...reveal(0.12 * i)}
            className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center backdrop-blur"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#0F1117] shadow-lg shadow-violet-500/10">
              <Icon className="h-6 w-6 text-cyan-300" />
            </div>
            <span className="text-[11px] font-semibold tracking-[0.3em] text-violet-300/70">{step}</span>
            <h3 className="mt-2 text-base font-semibold text-white">{title}</h3>
            <p className="mt-2.5 text-[13px] leading-relaxed text-text-secondary">{desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* -------------------------------- Final CTA -------------------------------- */

function FinalCTA() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <motion.div
        {...reveal()}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/15 via-[#111420] to-cyan-500/12 p-8 text-center shadow-[0_40px_120px_rgba(0,0,0,0.5)] sm:p-12"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(139,92,246,0.35),transparent_55%)]" />
        <div className="relative">
          <img src="/assets/logo.png" alt="Virtua Workspace" className="mx-auto h-auto w-40 object-contain sm:w-44" />
          <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Step into your workspace
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-text-secondary">
            Create an account and be inside the office in minutes. Already have access? Sign in and
            pick up where your team left off.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/register"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 via-fuchsia-500 to-cyan-400 px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-violet-500/25 transition-transform hover:scale-[1.03] sm:w-auto"
            >
              <FiUserPlus className="h-4 w-4" />
              Create account
            </Link>
            <Link
              to="/login"
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10 sm:w-auto"
            >
              <FiLogIn className="h-4 w-4" />
              Sign in
            </Link>
            <span className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-7 py-3.5 text-sm font-medium text-text-secondary sm:w-auto">
              <FiPlay className="h-4 w-4" />
              Recruiter demo — coming soon
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* --------------------------------- Footer ---------------------------------- */

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 bg-[#0B0E15]/60 backdrop-blur">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img
            src="/assets/logo-full.png"
            alt="Virtua Workspace"
            className="h-10 w-auto object-contain sm:h-11"
          />
          <p className="mt-4 max-w-sm text-[13px] leading-relaxed text-text-secondary">
            Where collaboration meets intelligent productivity. A shared virtual office for teams who
            want presence, focus and work in one place.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Product</h4>
          <ul className="mt-4 space-y-2.5 text-[13px] text-text-secondary">
            <li><a href="#product" className="transition-colors hover:text-white">Overview</a></li>
            <li><a href="#features" className="transition-colors hover:text-white">Features</a></li>
            <li><a href="#how" className="transition-colors hover:text-white">How it works</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">Access</h4>
          <ul className="mt-4 space-y-2.5 text-[13px] text-text-secondary">
            <li><Link to="/login" className="transition-colors hover:text-white">Sign in</Link></li>
            <li><Link to="/register" className="transition-colors hover:text-white">Create account</Link></li>
            <li><span className="cursor-not-allowed text-text-secondary/70">Recruiter demo — coming soon</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-4 text-[11px] text-text-secondary sm:flex-row sm:px-8">
          <span>© {year} Virtua Workspace. All rights reserved.</span>
          <span className="text-text-secondary/70">Built with React, Phaser &amp; Socket.IO</span>
        </div>
      </div>
    </footer>
  );
}
