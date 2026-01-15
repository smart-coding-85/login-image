// Theme-based className helpers
export const getThemeClasses = (isDark: boolean) => ({
  bg: isDark ? 'bg-slate-900/50' : 'bg-white/50',
  border: isDark ? 'border-slate-700/50' : 'border-slate-200/50',
  text: {
    primary: isDark ? 'text-white' : 'text-slate-900',
    secondary: isDark ? 'text-slate-300' : 'text-slate-700',
    muted: isDark ? 'text-slate-400' : 'text-slate-600',
    label: isDark ? 'text-slate-500' : 'text-slate-600',
  },
  input: {
    bg: isDark ? 'bg-slate-950/50' : 'bg-white',
    border: isDark ? 'border-slate-700' : 'border-slate-300',
    text: isDark ? 'text-white' : 'text-slate-900',
    placeholder: isDark ? 'placeholder-slate-500' : 'placeholder-slate-400',
  },
  button: {
    primary: isDark 
      ? 'bg-slate-800 hover:bg-slate-700 text-white border-slate-700' 
      : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300',
  },
});

// Utility function for conditional className
export const cn = (...classes: (string | boolean | undefined)[]): string => 
  classes.filter(Boolean).join(' ');

