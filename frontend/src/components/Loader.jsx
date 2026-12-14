// src/components/Loader.jsx
//
// Reusable loading indicator. `fullScreen` centers it in the viewport
// (used for auth-check on app boot); otherwise it's inline-sized for
// buttons and small sections.

export default function Loader({ fullScreen = false, size = 'md', label }) {
  const sizes = { sm: 'h-4 w-4 border-2', md: 'h-8 w-8 border-2', lg: 'h-12 w-12 border-[3px]' };

  const spinner = (
    <div className="flex flex-col items-center gap-3">
      <div
        className={`${sizes[size]} animate-spin rounded-full border-brand-200 border-t-brand-500`}
        role="status"
        aria-label={label || 'Loading'}
      />
      {label && <p className="text-sm text-slate-500">{label}</p>}
    </div>
  );

  if (!fullScreen) return spinner;

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">{spinner}</div>
  );
}
