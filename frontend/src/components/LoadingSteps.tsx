export function LoadingSteps({ steps, activeIndex }: { steps: string[]; activeIndex: number }) {
  return (
    <div className="space-y-3 rounded-2xl border border-blue-100 bg-blue-50 p-5">
      {steps.map((step, index) => (
        <div key={step} className="flex items-center gap-3 text-sm">
          <div className={`flex h-7 w-7 items-center justify-center rounded-full font-semibold ${index <= activeIndex ? 'bg-blue-600 text-white' : 'bg-white text-slate-400'}`}>
            {index + 1}
          </div>
          <span className={index <= activeIndex ? 'text-slate-900' : 'text-slate-500'}>{step}</span>
        </div>
      ))}
    </div>
  );
}
