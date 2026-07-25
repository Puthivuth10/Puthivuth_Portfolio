export function PageBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="animate-float absolute -left-32 top-24 h-[28rem] w-[28rem] rounded-full bg-primary/[0.07] blur-3xl" />
      <div className="animate-float-delayed absolute -right-24 top-[40%] h-80 w-80 rounded-full bg-chart-2/[0.06] blur-3xl" />
      <div className="animate-float absolute bottom-32 left-1/3 h-72 w-72 rounded-full bg-chart-3/[0.05] blur-3xl [animation-delay:4s]" />
    </div>
  )
}
