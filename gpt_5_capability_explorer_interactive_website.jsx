const React = window.React;
const { useState, useEffect, useMemo } = React;
// Framer Motion globals are provided by index.html; fall back to no-ops if missing
const motion = window.motion || new Proxy({}, { get: () => (props) => React.createElement('div', props, (props && props.children)) });
const AnimatePresence = window.AnimatePresence || (({ children }) => children);

// Simple UI components to replace shadcn/ui
const Button = ({ children, variant = "default", size = "default", className = "", onClick, disabled, ...props }) => {
  const baseClasses = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    ghost: "hover:bg-accent hover:text-accent-foreground",
    outline: "border border-input hover:bg-accent hover:text-accent-foreground"
  };
  const sizes = {
    default: "h-10 py-2 px-4",
    sm: "h-9 px-3 rounded-md",
    icon: "h-10 w-10"
  };
  return React.createElement("button", {
    className: `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`,
    onClick,
    disabled,
    ...props
  }, children);
};

const Input = ({ className = "", ...props }) => {
  return React.createElement("input", {
    className: `flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`,
    ...props
  });
};

const Badge = ({ children, variant = "default", className = "" }) => {
  const variants = {
    default: "bg-primary text-primary-foreground hover:bg-primary/80",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80"
  };
  return React.createElement("div", {
    className: `inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${variants[variant]} ${className}`
  }, children);
};

const Card = ({ children, className = "" }) => {
  return React.createElement("div", {
    className: `rounded-lg border bg-card text-card-foreground shadow-sm ${className}`
  }, children);
};

const CardHeader = ({ children, className = "" }) => {
  return React.createElement("div", {
    className: `flex flex-col space-y-1.5 p-6 ${className}`
  }, children);
};

const CardTitle = ({ children, className = "" }) => {
  return React.createElement("h3", {
    className: `text-2xl font-semibold leading-none tracking-tight ${className}`
  }, children);
};

const CardContent = ({ children, className = "" }) => {
  return React.createElement("div", {
    className: `p-6 pt-0 ${className}`
  }, children);
};

// Small help icon with native tooltip
const HelpTip = ({ title }) => (
  React.createElement('span', {
    title,
    className: 'ml-1 inline-flex items-center justify-center h-4 w-4 rounded-full text-[10px] font-semibold bg-sky-200 text-sky-700 align-middle'
  }, '?')
);

const Select = ({ children, value, onValueChange }) => {
  return React.createElement("select", {
    className: "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
    value,
    onChange: (e) => (onValueChange && onValueChange(e.target.value))
  }, children);
};

const SelectTrigger = ({ children }) => children;
const SelectValue = ({ placeholder }) => null;
const SelectContent = ({ children }) => children;
const SelectItem = ({ children, value }) => {
  return React.createElement("option", { value }, children);
};

const Switch = ({ checked, onCheckedChange }) => {
  return React.createElement("input", {
    type: "checkbox",
    checked,
    onChange: (e) => (onCheckedChange && onCheckedChange(e.target.checked)),
    className: "sr-only"
  });
};

const Tabs = ({ children, defaultValue, className = "" }) => {
  const [activeTab, setActiveTab] = React.useState(defaultValue);
  return React.createElement("div", { className }, 
    React.Children.map(children, child => 
      React.cloneElement(child, { activeTab, setActiveTab })
    )
  );
};

const TabsList = ({ children, className = "", activeTab, setActiveTab }) => {
  return React.createElement("div", {
    className: `inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground ${className}`
  }, React.Children.map(children, child => 
    React.cloneElement(child, { activeTab, setActiveTab })
  ));
};

const TabsTrigger = ({ children, value, activeTab, setActiveTab }) => {
  return React.createElement("button", {
    className: `inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${activeTab === value ? 'bg-background text-foreground shadow-sm' : ''}`,
    onClick: () => setActiveTab(value)
  }, children);
};

const TabsContent = ({ children, value, activeTab }) => {
  if (activeTab !== value) return null;
  return React.createElement("div", {
    className: "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
  }, children);
};

const Accordion = ({ children, type, collapsible, className = "" }) => {
  return React.createElement("div", { className }, children);
};

const AccordionItem = ({ children, value }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  return React.createElement("div", { className: "border-b" },
    React.Children.map(children, child =>
      React.cloneElement(child, { isOpen, setIsOpen })
    )
  );
};

const AccordionTrigger = ({ children, isOpen, setIsOpen }) => {
  return React.createElement("button", {
    className: "flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180",
    onClick: () => setIsOpen(!isOpen)
  }, children);
};

const AccordionContent = ({ children, isOpen }) => {
  if (!isOpen) return null;
  return React.createElement("div", {
    className: "pb-4 pt-0"
  }, children);
};

const Sheet = ({ children }) => children;
const SheetTrigger = ({ children, asChild }) => children;
const SheetContent = ({ children, side = "right", className = "" }) => children;
const SheetHeader = ({ children }) => children;
const SheetTitle = ({ children }) => React.createElement("h2", { className: "text-lg font-semibold" }, children);

const Tooltip = ({ children }) => children;
const TooltipProvider = ({ children }) => children;
const TooltipTrigger = ({ children, asChild }) => children;
const TooltipContent = ({ children }) => children;

const Separator = ({ className = "" }) => {
  return React.createElement("div", {
    className: `shrink-0 bg-border h-[1px] w-full ${className}`
  });
};

const cn = (...classes) => classes.filter(Boolean).join(' ');

// Lucide React icons (simplified versions)
const Sparkles = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" }), React.createElement("path", { d: "M5 3v4" }), React.createElement("path", { d: "M19 17v4" }), React.createElement("path", { d: "M3 5h4" }), React.createElement("path", { d: "M17 19h4" }));

const Rocket = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" }), React.createElement("path", { d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" }), React.createElement("path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" }), React.createElement("path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" }));

const Search = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("circle", { cx: "11", cy: "11", r: "8" }), React.createElement("path", { d: "m21 21-4.35-4.35" }));

const MousePointerClick = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "m9 9 5 12 1.8-5.2L21 14Z" }), React.createElement("path", { d: "M7.2 2.2 8 5.1l2.9.8-4.7 4.7z" }));

const Brain = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" }), React.createElement("path", { d: "M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" }));

const Code = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("polyline", { points: "16,18 22,12 16,6" }), React.createElement("polyline", { points: "8,6 2,12 8,18" }));

const Globe = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("circle", { cx: "12", cy: "12", r: "10" }), React.createElement("line", { x1: "2", x2: "22", y1: "12", y2: "12" }), React.createElement("path", { d: "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" }));

const ImageIcon = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }), React.createElement("circle", { cx: "9", cy: "9", r: "2" }), React.createElement("path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" }));

const BarChart3 = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "M3 3v18h18" }), React.createElement("path", { d: "M18 17V9" }), React.createElement("path", { d: "M13 17V5" }), React.createElement("path", { d: "M8 17v-3" }));

const FileText = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" }), React.createElement("polyline", { points: "14,2 14,8 20,8" }), React.createElement("line", { x1: "16", x2: "8", y1: "13", y2: "13" }), React.createElement("line", { x1: "16", x2: "8", y1: "17", y2: "17" }), React.createElement("polyline", { points: "10,9 9,9 8,9" }));

const LayoutGrid = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("rect", { width: "7", height: "7", x: "3", y: "3", rx: "1" }), React.createElement("rect", { width: "7", height: "7", x: "14", y: "3", rx: "1" }), React.createElement("rect", { width: "7", height: "7", x: "14", y: "14", rx: "1" }), React.createElement("rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" }));

const Workflow = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("rect", { width: "8", height: "8", x: "3", y: "3", rx: "2" }), React.createElement("path", { d: "M7 11v4a2 2 0 0 0 2 2h4" }), React.createElement("rect", { width: "8", height: "8", x: "13", y: "13", rx: "2" }));

const BookOpenText = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" }), React.createElement("path", { d: "M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" }), React.createElement("path", { d: "M6 8h2" }), React.createElement("path", { d: "M6 12h2" }), React.createElement("path", { d: "M16 8h2" }), React.createElement("path", { d: "M16 12h2" }));

const ShieldCheck = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }), React.createElement("path", { d: "m9 12 2 2 4-4" }));

const Layers = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("polygon", { points: "12,2 2,7 12,12 22,7 12,2" }), React.createElement("polyline", { points: "2,17 12,22 22,17" }), React.createElement("polyline", { points: "2,12 12,17 22,12" }));

const Download = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }), React.createElement("polyline", { points: "7,10 12,15 17,10" }), React.createElement("line", { x1: "12", x2: "12", y1: "15", y2: "3" }));

const SlidersHorizontal = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("line", { x1: "21", x2: "14", y1: "4", y2: "4" }), React.createElement("line", { x1: "10", x2: "3", y1: "4", y2: "4" }), React.createElement("line", { x1: "21", x2: "12", y1: "12", y2: "12" }), React.createElement("line", { x1: "8", x2: "3", y1: "12", y2: "12" }), React.createElement("line", { x1: "21", x2: "16", y1: "20", y2: "20" }), React.createElement("line", { x1: "12", x2: "3", y1: "20", y2: "20" }), React.createElement("line", { x1: "14", x2: "14", y1: "2", y2: "6" }), React.createElement("line", { x1: "8", x2: "8", y1: "10", y2: "14" }), React.createElement("line", { x1: "16", x2: "16", y1: "18", y2: "22" }));

const Filter = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("polygon", { points: "22,3 2,3 10,12.46 10,19 14,21 14,12.46 22,3" }));

const Info = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("circle", { cx: "12", cy: "12", r: "10" }), React.createElement("path", { d: "M12 16v-4" }), React.createElement("path", { d: "M12 8h.01" }));

const MonitorSmartphone = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" }), React.createElement("path", { d: "M10 19v-3.96 3.15" }), React.createElement("path", { d: "M7 19h5" }), React.createElement("rect", { width: "6", height: "10", x: "16", y: "12", rx: "2" }));

const Sun = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("circle", { cx: "12", cy: "12", r: "4" }), React.createElement("path", { d: "M12 2v2" }), React.createElement("path", { d: "M12 20v2" }), React.createElement("path", { d: "m4.93 4.93 1.41 1.41" }), React.createElement("path", { d: "m17.66 17.66 1.41 1.41" }), React.createElement("path", { d: "M2 12h2" }), React.createElement("path", { d: "M20 12h2" }), React.createElement("path", { d: "m6.34 17.66-1.41 1.41" }), React.createElement("path", { d: "m19.07 4.93-1.41 1.41" }));

const MoonStar = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }), React.createElement("path", { d: "M19 3v4" }), React.createElement("path", { d: "M21 5h-4" }));

const Zap = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("polygon", { points: "13,2 3,14 12,14 11,22 21,10 12,10 13,2" }));

const ClipboardCopy = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }), React.createElement("path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }), React.createElement("path", { d: "M12 11h4" }), React.createElement("path", { d: "M12 16h4" }), React.createElement("path", { d: "M8 11h.01" }), React.createElement("path", { d: "M8 16h.01" }));

const Check = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("polyline", { points: "20,6 9,17 4,12" }));

const Settings = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" }), React.createElement("circle", { cx: "12", cy: "12", r: "3" }));

const ArrowLeft = ({ className = "", ...props }) => React.createElement("svg", { className, width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...props }, React.createElement("path", { d: "m12 19-7-7 7-7" }), React.createElement("path", { d: "M19 12H5" }));

// ————————————————————————————————
// Demo data model with scenario prompts
// ————————————————————————————————
const TAGS = [
  "Core",
  "Advanced",
  "Tooling",
  "Specialty",
  "Education",
  "Strategy",
  "DataViz",
  "Code",
  "Images",
  "Docs",
  "Automation",
];

const CAPABILITIES = [
  {
    id: "convo",
    title: "Conversational Understanding",
    icon: Brain,
    summary: "Long-horizon, context-aware dialogue with adaptive tone and depth.",
    details:
      "Maintains topic continuity across turns, tracks nuanced user preferences, and adapts style (formal/informal, concise/expansive). Useful for coaching, stakeholder comms, and expert Q&A.",
    tags: ["Core"],
    examples: ["Summarize a 50-page report into a 1-page brief for execs", "Roleplay a client meeting to practice objection handling"],
    prompts: [
      "You are my executive coach. In 6 bullets, prep me for a 15‑min update to the VP on project risks and asks.",
      "Roleplay a skeptical client who questions our pricing strategy. Challenge me with 5 realistic questions, then score my answers.",
      "Rewrite this email to be concise, positive, and action‑oriented for senior leadership (paste below).",
    ],
  },
  {
    id: "reasoning",
    title: "Complex Reasoning",
    icon: Layers,
    summary: "Multi-step logic, planning, what-if analysis, and trade-off evaluation.",
    details:
      "Handles nested constraints, decomposes ambiguous asks, and returns structured plans with assumptions and risks. Great for roadmaps, experiments, and decision matrices.",
    tags: ["Core", "Strategy"],
    examples: ["Prioritize a tech roadmap under budget constraints", "Design A/B tests and interpret results"],
    prompts: [
      "Given a $500k cap and 6 months, prioritize 7 AI initiatives for our e-commerce platform with ROI, risk, and owners.",
      "We might hire 2 roles. Create a decision matrix comparing a Data Scientist vs. Product Manager across outcomes.",
      "Run a what‑if: If cloud computing costs double, how should we restructure our infrastructure architecture?",
    ],
  },
  {
    id: "summarize",
    title: "Summarize & Synthesize",
    icon: BookOpenText,
    summary: "Condense large content into crisp, actionable outputs.",
    details:
      "Creates abstracts, executive summaries, talking points, and side-by-side comparisons. Can also generate FAQs and checklists.",
    tags: ["Core", "Docs", "Education"],
    examples: ["Turn meeting notes into action items", "Compare three vendors with a scoring rubric"],
    prompts: [
      "Turn these 5 pages of notes into: (1) executive summary, (2) decisions, (3) open risks, (4) next 7‑day plan.",
      "Compare VendorA vs VendorB vs Build‑In‑House for insights mining. Output a weighted scorecard and recommendation.",
    ],
  },
  {
    id: "code",
    title: "Code Writing & Debugging",
    icon: Code,
    summary: "Generate, explain, and optimize code across many languages.",
    details:
      "Builds scripts, APIs, frontends, and data pipelines; explains errors; proposes tests. Useful for prototypes and automation.",
    tags: ["Advanced", "Code"],
    examples: ["Create a Python ETL to clean CSVs", "Build a React dashboard with charts"],
    prompts: [
      "Write a Python script that ingests a CSV, normalizes headers, drops duplicates, and saves an XLSX summary sheet.",
      "Create a responsive HTML5 + vanilla JS page with a dark‑mode toggle and a search filter over a list of items.",
      "Explain why this function is O(n^2) and refactor to O(n log n). Include unit tests.",
    ],
  },
  {
    id: "dataviz",
    title: "Data Analysis & Visualization",
    icon: BarChart3,
    summary: "Explore data, compute stats, and render charts and tables.",
    details:
      "Calculates descriptive stats, trends, and correlations; produces charts, pivot-style summaries, and exports to CSV/XLSX.",
    tags: ["Advanced", "DataViz"],
    examples: ["Analyze sales metrics and create a KPI deck", "Forecast content backlog throughput"],
    prompts: [
      "Given a CSV of project milestones, compute cycle times and visualize distributions. Flag outliers and suggest actions.",
      "Build a PPTX with 6 charts summarizing monthly customer engagement trends and commentary for each slide.",
    ],
  },
  {
    id: "web",
    icon: Globe,
    summary: "Pull up-to-date info, cite sources, and verify facts.",
    details:
      "Searches news, papers, docs; adds citations; contrasts viewpoints. Helpful for literature sweeps and market scans.",
    tags: ["Tooling"],
    examples: ["Daily tech news brief at 6:45am", "Check competitor pricing policies and summarize changes"],
    prompts: [
      "Sweep tech blogs + industry publications for yesterday's articles on AI automation. Summarize 5, tag type (🔬/📰/📊), add why it matters.",
      "Find 3 recent vendor posts on content quality assurance with citations and summarize their evaluation methods.",
    ],
  },
  {
    id: "images",
    title: "Image Generation & Editing",
    icon: ImageIcon,
    summary: "Create or edit images, diagrams, and infographics from prompts.",
    details:
      "Designs explainer graphics, UI mockups, and marketing visuals; can edit uploaded images (remove objects, restyle, enhance).",
    tags: ["Images", "Specialty"],
    examples: ["Process flow infographic for team training", "Hero illustration for a landing page"],
    prompts: [
      "Create a clean workflow diagram for our sales process suitable for a business presentation, with labeled steps and professional palette.",
      "Edit this PNG to remove background and output a transparent SVG for presentation use.",
    ],
  },
  {
    id: "docs",
    title: "Document Creation (PDF/DOCX/PPTX/XLSX)",
    icon: FileText,
    summary: "Produce polished files: reports, slides, and multi-sheet workbooks.",
    details:
      "Applies templates, charts, and export flows. Supports Unicode for international docs and can generate tables of contents.",
    tags: ["Docs", "Tooling"],
    examples: ["Investor-style memo PDF", "PowerPoint with auto-generated charts"],
    prompts: [
      "Draft a 2‑page product brief as DOCX with sections: Problem, Solution, Tech, Timeline, Risks, Ask.",
      "Generate a 10‑slide PPTX that explains our AI governance model. Include an org chart and RACI table.",
    ],
  },
  {
    id: "automation",
    title: "Task Automation & Scheduling",
    icon: Workflow,
    summary: "Set recurring tasks to research, summarize, and deliver.",
    details:
      "Automates daily news scans, competitive tracking, and reminders; formats outputs for email, Slack, or dashboards.",
    tags: ["Automation", "Specialty"],
    examples: ["5am industry news update with emojis/tags", "Weekly competitive intelligence digest"],
    prompts: [
      "Create a daily 6:45am task to deliver new AI/tech job postings with titles, companies, and links.",
      "Every Friday at 4pm, compile a weekly summary of project decisions from docs and send as a PDF.",
    ],
  },
  {
    id: "ux",
    title: "Interactive HTML5/Canvas Apps",
    icon: LayoutGrid,
    summary: "Build responsive, animated web UIs with charts and state.",
    details:
      "Implements semantic HTML5, CSS Grid/Flexbox, Framer Motion animations, charts, and theme toggles.",
    tags: ["Advanced", "Code"],
    examples: ["Capability explorer site (this)", "Interactive learning module with quizzes"],
    prompts: [
      "Create a responsive landing page with hero, features grid, FAQ accordion, and smooth‑scroll anchors.",
      "Build a canvas‑based chart demo with a theme toggle and data filter.",
    ],
  },
  {
    id: "security",
    title: "Governance & Guardrails Awareness",
    icon: ShieldCheck,
    summary: "Draft policies, red-team prompts, and risk controls.",
    details:
      "Outlines compliance patterns, evaluation checklists, and safety-by-design guidance for responsible AI adoption.",
    tags: ["Strategy", "Specialty"],
    examples: ["Data privacy checklist for AI systems", "Bias evaluation plan for content generation"],
    prompts: [
      "Draft a lightweight eval plan for hallucination and bias for a customer service AI assistant. Include acceptance criteria.",
      "Create a one‑page policy for PII handling in AI workflows with do/don't examples.",
    ],
  },
  {
    id: "prompt-optimizer",
    title: "Prompt Optimizer",
    icon: Settings,
    summary: "Generate optimized prompts using advanced templates and techniques.",
    details:
      "Creates multiple prompt variations using proven techniques like agentic eagerness, tool preambles, and reasoning frameworks. Supports various models and verbosity levels.",
    tags: ["Tooling", "Advanced"],
    examples: ["Generate coding excellence prompts", "Create agentic workflow templates"],
    prompts: [
      "Create a prompt template for building React applications with best practices and error handling.",
      "Generate an agentic prompt that balances exploration with decisiveness for data analysis tasks.",
    ],
    interactive: true,
  },
];

const FILE_TYPES = [
  { ext: "PDF", note: "Reports, whitepapers, printable outputs" },
  { ext: "DOCX", note: "Formal documents & templates" },
  { ext: "PPTX", note: "Presentations with charts & images" },
  { ext: "XLSX", note: "Multi-sheet workbooks & formulas" },
  { ext: "CSV", note: "Interoperable data exports" },
  { ext: "MD", note: "Lightweight technical docs" },
  { ext: "HTML/CSS/JS", note: "Interactive web apps" },
  { ext: "JSON/XML", note: "Configs & structured data" },
];

const CATEGORIES = ["All", ...new Set(CAPABILITIES.flatMap(c => c.tags))];

// ————————————————————————————————
// Small UI helpers
// ————————————————————————————————
function Pill({ label }) {
  return (
    <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs">
      {label}
    </Badge>
  );
}

function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="w-full py-12 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mb-8 md:mb-12 flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-4xl font-semibold tracking-tight">{title}</h2>
            {subtitle && <p className="mt-2 text-muted-foreground max-w-3xl">{subtitle}</p>}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

// Main Component
// ————————————————————————————————
function GPT5CapabilityExplorer() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("All");
  const [dense, setDense] = React.useState(false);
  const [dark, setDark] = React.useState(true);
  const [sort, setSort] = React.useState("impact");
  const [currentView, setCurrentView] = React.useState("explorer");

  // Persist & apply dark mode by toggling the <html> class (Tailwind dark mode class strategy)
  React.useEffect(() => {
    const stored = localStorage.getItem("theme");
    const initialDark = stored ? stored === "dark" : true;
    setDark(initialDark);
    document.documentElement.classList.toggle("dark", initialDark);
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  const filteredCapabilities = React.useMemo(() => {
    const base = CAPABILITIES.filter((c) =>
      (category === "All" || c.tags.includes(category)) &&
      (query.trim().length === 0 ||
        [c.title, c.summary, c.details, ...c.tags, ...(c.examples || []), ...(c.prompts || [])]
          .join(" ")
          .toLowerCase()
          .includes(query.toLowerCase()))
    );

    return base.sort((a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title);
      if (sort === "tag") return (a.tags[0] || "").localeCompare(b.tags[0] || "");
      // impact heuristic
      const weight = (x) => (x.tags.includes("Advanced") ? 3 : 0) + (x.tags.includes("Tooling") ? 2 : 0) + (x.tags.includes("Core") ? 1 : 0);
      return weight(b) - weight(a);
    });
  }, [query, category, sort]);

  if (currentView === "prompt-optimizer") {
    return <PromptOptimizer onBack={() => setCurrentView("explorer")} dark={dark} toggleDark={toggleDark} />;
  }

  return (
    <div style={{ scrollBehavior: "smooth" }}>
      <div className="bg-background text-foreground min-h-screen">
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-50 border-b bg-background/75 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="mx-auto max-w-7xl px-4 md:px-8 h-16 flex items-center gap-3">
            <Sparkles className="h-6 w-6" />
            <span className="font-semibold tracking-tight">GPT‑5 Capability Explorer</span>
            <div className="ml-auto flex items-center gap-2">
              <Button variant="outline" size="sm" className="gap-2" onClick={() => setCurrentView('prompt-optimizer')}>
                <Rocket className="h-4 w-4"/>
                GPT5 Prompt Optimizer
              </Button>
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2"><MonitorSmartphone className="h-4 w-4"/>About</Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-full sm:max-w-md">
                  {/* About content intentionally left blank per request */}
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>

        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(60%_60%_at_50%_40%,#000_20%,transparent)]">
            <div className="absolute -top-24 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500 via-sky-500 to-emerald-400 blur-3xl"/>
          </div>
          <div className="mx-auto max-w-7xl px-4 md:px-8 py-12 md:py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <motion.h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                  Discover Everything <span className="bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-400 bg-clip-text text-transparent">GPT‑5</span> Can Do
                </motion.h1>
                <div className="mt-1 text-sm text-muted-foreground">Created by Vivek.</div>
                <p className="mt-4 text-muted-foreground max-w-prose">
                  Explore capabilities across language, data, code, automation, and design. Filter by category and open examples to see how each feature can accelerate your work.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a href="#explore"><Button className="gap-2"><Rocket className="h-4 w-4"/>Explore</Button></a>
                  <a href="#deliverables"><Button variant="outline" className="gap-2"><Download className="h-4 w-4"/>See Deliverables</Button></a>
                </div>
              </div>
              <div className="relative">
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="rounded-2xl border bg-card p-6 shadow-sm">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Zap className="h-4 w-4"/> Live Filters
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex gap-2 items-center">
                      <Search className="h-4 w-4 text-muted-foreground"/>
                      <Input placeholder="Search capabilities…" value={query} onChange={e=>setQuery(e.target.value)} />
                    </div>
                    <div className="flex gap-2 items-center">
                      <Filter className="h-4 w-4 text-muted-foreground"/>
                      <Select value={category} onValueChange={(v)=>setCategory(v)}>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="Category" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map((c)=> (
                            <SelectItem key={c} value={c}>{c}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex gap-2 items-center">
                      <SlidersHorizontal className="h-4 w-4 text-muted-foreground"/>
                      <Select value={sort} onValueChange={(v)=>setSort(v)}>
                        <SelectTrigger className="w-full"><SelectValue placeholder="Sort"/></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="impact">Impact</SelectItem>
                          <SelectItem value="az">A → Z</SelectItem>
                          <SelectItem value="tag">By Tag</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-2">
                      <div className="text-sm">
                        <div className="font-medium">Dense layout</div>
                        <div className="text-muted-foreground">Show more cards per row</div>
                      </div>
                      <Switch checked={dense} onCheckedChange={setDense} />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Explorer */}
        <Section id="explore" title="Explore Capabilities" subtitle="Use filters to tailor the view. Click a card to expand details and example prompts.">
          <div className={cn("grid gap-4", dense ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3")}> 
            <AnimatePresence>
              {filteredCapabilities.map((cap) => (
                <motion.div key={cap.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: 0.2 }}>
                  <CapabilityCard 
                    capability={cap} 
                    onInteractiveClick={(id) => {
                      if (id === 'prompt-optimizer') {
                        setCurrentView('prompt-optimizer');
                      }
                    }}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Section>

        {/* Deliverables */}
        <Section id="deliverables" title="Files & Deliverables" subtitle="Examples of outputs GPT‑5 can create or export.">
          <Tabs defaultValue="files" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
              <TabsTrigger value="files"><FileText className="h-4 w-4 mr-2"/>Files</TabsTrigger>
              <TabsTrigger value="html"><LayoutGrid className="h-4 w-4 mr-2"/>HTML5</TabsTrigger>
              <TabsTrigger value="code"><Code className="h-4 w-4 mr-2"/>Code</TabsTrigger>
              <TabsTrigger value="viz"><BarChart3 className="h-4 w-4 mr-2"/>Charts</TabsTrigger>
              <TabsTrigger value="image"><ImageIcon className="h-4 w-4 mr-2"/>Images</TabsTrigger>
              <TabsTrigger value="auto"><Workflow className="h-4 w-4 mr-2"/>Automation</TabsTrigger>
            </TabsList>

            <TabsContent value="files" className="mt-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {FILE_TYPES.map((f) => (
                  <Card key={f.ext} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <FileText className="h-5 w-5"/> {f.ext}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">{f.note}</CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="html" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>HTML5 Features</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 list-disc pl-6">
                    <li>Semantic elements (<code>&lt;header&gt;</code>, <code>&lt;section&gt;</code>, <code>&lt;main&gt;</code>) for accessibility</li>
                    <li>Responsive layouts with Flexbox & Grid</li>
                    <li>Canvas & SVG for graphics and data viz</li>
                    <li>Client-side interactivity with state and animations</li>
                    <li>Theme toggles, keyboard navigation, and focus states</li>
                    <li>PWA-ready structure (manifest & service worker stubs)</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="code" className="mt-6">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                  <AccordionTrigger>Example: Data cleaning script (Python)</AccordionTrigger>
                  <AccordionContent>
                    <pre className="rounded-lg bg-muted p-4 text-xs overflow-auto"><code>{`# Load CSV, normalize columns, export clean file
import pandas as pd

df = pd.read_csv('raw.csv')
df.columns = [c.strip().lower().replace(' ', '_') for c in df.columns]
df = df.drop_duplicates()
df.to_csv('clean.csv', index=False)
print('Cleaned rows:', len(df))`}</code></pre>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>Example: Frontend component (React)</AccordionTrigger>
                  <AccordionContent>
                    <pre className="rounded-lg bg-muted p-4 text-xs overflow-auto"><code>{`export function Stat({label, value}){
  return (<div className='p-3 rounded-xl border'><div className='text-xs text-muted-foreground'>{label}</div><div className='text-2xl font-semibold'>{value}</div></div>)
}`}</code></pre>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </TabsContent>

            <TabsContent value="viz" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Visualization Options</CardTitle>
                </CardHeader>
                <CardContent className="text-sm space-y-3">
                  <p>Bar/line/scatter charts, KPI tiles, and small-multiples. Export to PNG/SVG or embed directly.</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="rounded-xl border p-4">
                      <div className="font-medium mb-1">Dashboards</div>
                      <p className="text-muted-foreground text-sm">Interactive filters, drilldowns, and annotations.</p>
                    </div>
                    <div className="rounded-xl border p-4">
                      <div className="font-medium mb-1">Reports</div>
                      <p className="text-muted-foreground text-sm">Auto-generated charts for PPTX/PDF exports.</p>
                    </div>
                    <div className="rounded-xl border p-4">
                      <div className="font-medium mb-1">Explainers</div>
                      <p className="text-muted-foreground text-sm">Annotated visuals to teach complex concepts.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="image" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Image Generation & Editing</CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  Create diagrams, infographics, and marketing visuals; upscale or restyle uploaded images; generate transparent-background assets for slide decks and apps.
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="auto" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Automation Patterns</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="grid grid-cols-1 lg:grid-cols-3 gap-3 list-disc pl-6 text-sm">
                    <li>Daily news/CI scans with citations & tags</li>
                    <li>Weekly status rollups from docs and chats</li>
                    <li>Scheduled literature sweeps and exports to CSV/PDF</li>
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </Section>

        {/* FAQ */}
        <Section id="faq" title="FAQ" subtitle="Common questions about GPT‑5 capabilities and outputs.">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="f1">
              <AccordionTrigger>How is GPT‑5 different from earlier models?</AccordionTrigger>
              <AccordionContent>
                Improved reasoning depth, longer context handling, better multimodal precision, more reliable style control, and stronger tool integrations.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="f2">
              <AccordionTrigger>Can it export production-ready files?</AccordionTrigger>
              <AccordionContent>
                Yes—PDF, DOCX, PPTX, XLSX, CSV, Markdown, and web assets (HTML/CSS/JS). It can also generate code scaffolds and data schemas.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="f3">
              <AccordionTrigger>Does it support responsive, accessible web UIs?</AccordionTrigger>
              <AccordionContent>
                This demo itself uses semantic HTML, accessible components, and responsive layouts with light/dark theming.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Section>

        {/* Footer with working buttons and credit */}
        <footer className="border-t">
          <div className="mx-auto max-w-7xl px-4 md:px-8 py-8 text-sm text-muted-foreground flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4"/>
                <span>GPT‑5 Capability Explorer</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                {TAGS.slice(0,6).map(t => <Pill key={t} label={t} />)}
              </div>
              <div className="opacity-75">Built with React • Tailwind • shadcn/ui • Framer Motion • <span className="font-medium">Developed by Vivek</span></div>
            </div>
            <div className="flex flex-wrap gap-2">
              <a href="#explore"><Button variant="secondary" size="sm">Explore</Button></a>
              <a href="#deliverables"><Button variant="secondary" size="sm">Deliverables</Button></a>
              <a href="#faq"><Button variant="secondary" size="sm">FAQ</Button></a>
              <a href="#top" onClick={(e)=>{e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'});}}><Button variant="outline" size="sm">Back to top</Button></a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

// ————————————————————————————————
// Prompt Optimizer Component
// ————————————————————————————————
function PromptOptimizer({ onBack, dark, toggleDark }) {
  const [goal, setGoal] = React.useState("");
  const [context, setContext] = React.useState("");
  const [constraints, setConstraints] = React.useState("");
  const [model, setModel] = React.useState("qwen3-235b");
  const [verbosity, setVerbosity] = React.useState("medium");
  const [template, setTemplate] = React.useState(null);
  const [results, setResults] = React.useState([]);
  const [isGenerating, setIsGenerating] = React.useState(false);
  const [status, setStatus] = React.useState("");
  const [templatePreset, setTemplatePreset] = React.useState("all");
  const [generatingId, setGeneratingId] = React.useState(null);

  const API_ENDPOINT = 'https://api.venice.ai/api/v1/chat/completions';
  const API_KEY = 'ntmhtbP2fr_pOQsmuLPuN_nm6lm2INWKiNcvrdEfEC';

  const models = [
    { value: "qwen3-235b", label: "Venice Large (Qwen3‑235B)" },
    { value: "deepseek-r1-671b", label: "DeepSeek R1 (reasoning)" },
    { value: "mistral-31-24b", label: "Mistral 3.1 24B" },
    { value: "llama-3.3-70b", label: "Llama 3.3 70B" },
    { value: "qwen3-4b", label: "Venice Small (fast)" },
    { value: "venice-uncensored", label: "Venice Uncensored 1.1" }
  ];

  const templatePresets = [
    { value: "all", label: "All templates" },
    { value: "thinking", label: "Think/work harder" },
    { value: "planning", label: "Planning phases" },
    { value: "explicit", label: "Be explicit" },
    { value: "structure", label: "Structured prompting" },
    { value: "complex", label: "Complex prompts" },
    { value: "explain", label: "Share thought process" },
    { value: "conflict", label: "Avoid conflicts" },
    { value: "iterate", label: "Iteration rubric" },
    { value: "metaprompt", label: "Metaprompting" },
    { value: "parallel", label: "Parallel processing" },
    { value: "reasoning", label: "Reasoning effort" },
    { value: "verbosity", label: "Verbosity" }
  ];

  const generatePrompts = async () => {
    setIsGenerating(true);
    setStatus("Generating...");
    setResults([]);

    // Template generation
    const templates = getTemplates(goal, context, constraints, { verbosity });
    const filteredTemplates = filterTemplatesByPreset(templates, templatePreset);
    
    try {
      const newResults = [];
      for (const template of filteredTemplates) {
        const result = await veniceChat({
          model,
          content: template.ask,
          temperature: verbosity === 'low' ? 0.3 : verbosity === 'high' ? 0.9 : 0.6
        });
        newResults.push({
          id: template.id,
          title: template.title,
          content: result
        });
      }
      setResults(newResults);
      setStatus("Done");
    } catch (error) {
      setStatus("Error: " + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const generateOne = async (template) => {
    setGeneratingId(template.id);
    try {
      const result = await veniceChat({
        model,
        content: template.ask,
        temperature: verbosity === 'low' ? 0.3 : verbosity === 'high' ? 0.9 : 0.6
      });
      
      // Add or update the result
      setResults(prev => {
        const existing = prev.find(r => r.id === template.id);
        if (existing) {
          return prev.map(r => r.id === template.id ? { ...r, content: result } : r);
        } else {
          return [...prev, { id: template.id, title: template.title, content: result }];
        }
      });
      
      setStatus("Generated: " + template.title);
    } catch (error) {
      setStatus("Error: " + error.message);
    } finally {
      setGeneratingId(null);
    }
  };

  const veniceChat = async ({ model, content, temperature = 0.6 }) => {
    const actualModel = model; // Venice models only
    const response = await fetch(API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: actualModel,
        messages: [{ role: 'user', content }],
        temperature,
        max_tokens: 1200,
        stream: false
      })
    });

    if (!response.ok) {
      throw new Error(`API error ${response.status}`);
    }

    const data = await response.json();
    return (data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || '';
  };

  const getTemplates = (goal, ctx, cons, opts) => {
    const base = `${goal}${ctx ? `\nContext: ${ctx}` : ''}${cons ? `\nConstraints: ${cons}` : ''}`;
    const CONTRACT = (
      `You are a world-class prompt engineer for GPT-5.\n\n` +
      `Return exactly two sections in this order, with no extra commentary before or after:\n\n` +
      `1) Optimized Prompt:\n` +
      `\n\u0060\u0060\u0060text\n[Your final optimized GPT-5 prompt here, concise and explicit. Use placeholders like [GOAL], [CONTEXT], [CONSTRAINTS] as applicable.]\n\u0060\u0060\u0060\n\n` +
      `2) Example Answer:\n` +
      `A brief sample response (<= 8 lines) as if GPT-5 executed the optimized prompt using the base inputs. Keep it realistic and focused.\n`);
    return [
      // Think / Work Harder
      {
        id: 'thinking-basic',
        title: 'Think/Work Harder',
        ask: `${CONTRACT}\n\nTechnique: Tell it to Think/Work Harder.\nInstruction: Append a concise directive like 'Think harder.' or 'Think deeper.' to encourage deeper reasoning and verification.\n\nBase Inputs:\n${base}`
      },
      {
        id: 'thinking-ultra',
        title: 'Ultra Deep Thinking Mode',
        ask: `${CONTRACT}\n\nTechnique: Ultra-Think / Deep Thinking Mode.\nInstruction: Require a preface that the model will think deeply (at least 5 minutes metaphorically), outline the task, break it into subtasks, challenge assumptions, explore multiple angles, and triple-verify key claims.\nInclude a short directive such as 'Think deeply. Ultrathink at a minimum.'\n\nBase Inputs:\n${base}`
      },
      // Planning Phases
      {
        id: 'planning-phases',
        title: 'Planning Phases',
        ask: `${CONTRACT}\n\nTechnique: Planning Phases.\nInstruction: Before answering, require the model to: (1) Decompose the request, (2) Identify ambiguities, (3) Create a structured approach, (4) Validate understanding.\n\nBase Inputs:\n${base}`
      },
      {
        id: 'planning-todo',
        title: 'Mental To‑Do List',
        ask: `${CONTRACT}\n\nTechnique: Mental To-Do List.\nInstruction: Include a simple progress tracker: Primary Objective, Subtask 1, Subtask 2, Validation Step, Final Review.\n\nBase Inputs:\n${base}`
      },
      // Be Extremely Explicit
      {
        id: 'explicitness',
        title: 'Be Extremely Explicit',
        ask: `${CONTRACT}\n\nTechnique: Be Extremely Explicit.\nInstruction: Define tone, style, structure, and exact output contract. Keep setup concise but highly specific; state required parameters and acceptance criteria.\n\nBase Inputs:\n${base}`
      },
      // Structure Your Prompts
      {
        id: 'structure',
        title: 'Structured Prompt (Definition/Required/Format/Sequence)',
        ask: `${CONTRACT}\n\nTechnique: Structure Your Prompts.\nInstruction: Use labeled sections: Definition, Required, Format and Style, Sequence, Avoid/Prohibited, Unclear Inputs.\n\nTask:\n${base}`
      },
      // Complex Prompts
      {
        id: 'complex',
        title: 'Complex Prompt (Reasoning & Validation)',
        ask: `${CONTRACT}\n\nTechnique: Complex Prompts with Reasoning & Validation.\nInstruction: Require pre-execution reasoning, a planning phase, validation checkpoints, and a post-action review.\n\nBase Inputs:\n${base}`
      },
      // Share thought process
      {
        id: 'share-thought',
        title: 'Share Thought Process (brief)',
        ask: `${CONTRACT}\n\nTechnique: Share Thought Process.\nInstruction: In the optimized prompt, ask the model to begin the final answer with a brief explanation summarizing its thought process and approach (2-3 sentences).\n\nBase Inputs:\n${base}`
      },
      // Avoid Conflicting Instructions
      {
        id: 'conflict-resolution',
        title: 'Avoid Conflicting Instructions',
        ask: `${CONTRACT}\n\nTechnique: Avoid Conflicting Instructions.\nInstruction: Add a conflict resolution rule set. Example: In emergencies, skip lookups and immediately provide 911 guidance.\n\nBase Inputs:\n${base}`
      },
      // Iteration rubric
      {
        id: 'iteration-rubric',
        title: 'Iteration via Excellence Rubric',
        ask: `${CONTRACT}\n\nTechnique: Call on Iteration Capabilities.\nInstruction: Require the model to internally construct a private excellence rubric (5–7 categories), iterate until top marks, then present the final answer only.\n\nBase Inputs:\n${base}`
      },
      // Metaprompting
      {
        id: 'metaprompt',
        title: 'Metaprompt: Prompt Generator for GPT‑5',
        ask: `${CONTRACT}\n\nTechnique: Metaprompting.\nInstruction: Act as a prompt generator for GPT-5. Produce the clearest, most effective prompt possible for the user's task, stating the goal, required end state, and precise output contract. Optionally include minimal edits addressing common shortcomings while preserving most of the original.\n\nUser task:\n${base}`
      },
      // Parallel Processing
      {
        id: 'parallel',
        title: 'Parallel Processing',
        ask: `${CONTRACT}\n\nTechnique: Parallel Processing.\nInstruction: Authorize parallel handling of independent tasks; disallow parallelism when outputs are interdependent.\n\nBase Inputs:\n${base}`
      },
      // Reasoning Effort
      {
        id: 'reasoning-effort',
        title: 'High Reasoning Effort',
        ask: `${CONTRACT}\n\nTechnique: Reasoning Effort.\nInstruction: Require a high level of reasoning with explicit justification for key steps and decisions.\n\nBase Inputs:\n${base}`
      },
      // Verbosity
      {
        id: 'verbosity',
        title: 'Verbosity (Concise)',
        ask: `${CONTRACT}\n\nTechnique: Verbosity.\nInstruction: Require concise output; answers should be to-the-point and avoid extraneous detail.\n\nBase Inputs:\n${base}`
      }
    ];
  };

  const filterTemplatesByPreset = (templates, preset) => {
    if (preset === 'all') return templates;
    return templates.filter(t => t.id.includes(preset.replace('_', '-')));
  };

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Header with subtle gradient accent */}
      <div className="sticky top-0 z-50 border-b bg-gradient-to-r from-sky-50 to-emerald-50 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 md:px-8 h-16 flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Settings className="h-6 w-6" />
          <span className="font-semibold tracking-tight">Prompt Optimizer</span>
          <div className="ml-auto" />
        </div>
      </div>

    <div className="max-w-7xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Controls on the right */}
      <div className="flex flex-col gap-6 lg:col-span-1 lg:order-2 order-1">
        <div className="card p-4 bg-white/60 border-sky-100">
          <div className="flex items-start justify-between mb-3">
            <h2 className="text-lg font-semibold">Controls</h2>
            <span className="text-xs text-muted-foreground">{status}</span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Your task / goal <HelpTip title="What do you want the model to accomplish?"/></label>
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full resize-y rounded-lg border border-input bg-background p-3"
                rows="4"
                placeholder="Describe what you want the agent to do..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Context (optional) <HelpTip title="Add details that change the answer: audience, brand, files, links, constraints."/></label>
              <textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                className="w-full resize-y rounded-lg border border-input bg-background p-3"
                rows="3"
                placeholder="Key background, repos, APIs, constraints..."
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Model <HelpTip title="Venice API models only."/></label>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {models.map(m => (
                      <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Verbosity <HelpTip title="Higher = longer explanations. Lower = concise."/></label>
                <Select value={verbosity} onValueChange={setVerbosity}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Templates <HelpTip title="Pick a category, then click Generate on any tile."/></label>
              <Select value={templatePreset} onValueChange={setTemplatePreset}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {templatePresets.map(t => (
                    <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <Button onClick={generatePrompts} disabled={isGenerating} className="flex-1">
                {isGenerating ? "Generating..." : "Generate All (visible)"}
              </Button>
              <Button variant="outline" onClick={() => setResults([])}>
                Clear
              </Button>
            </div>
          </div>
        </div>

        {/* Results directly under controls */}
        <div className="space-y-4">
          {results.map((result) => (
            <Card key={result.id} className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold">{result.title}</h3>
                <Button variant="ghost" size="sm" onClick={() => navigator.clipboard.writeText(result.content)}>
                  <ClipboardCopy className="h-4 w-4" />
                </Button>
              </div>
              <pre className="overflow-auto max-h-96 rounded-lg border bg-muted p-3 text-sm whitespace-pre-wrap">
                {result.content}
              </pre>
            </Card>
          ))}
        </div>
      </div>

      {/* Template grid on the left */}
      <div className="lg:col-span-2 order-2 lg:order-1">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold">Templates</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-3">
          {filterTemplatesByPreset(
            getTemplates(goal, context, constraints, { verbosity }),
            templatePreset
          ).map((t) => (
            <Card key={t.id} className="p-3 border-sky-100 bg-gradient-to-br from-white to-sky-50">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-medium leading-snug flex-1 break-words">{t.title}</div>
                <Button size="sm" onClick={() => generateOne(t)} disabled={isGenerating || generatingId === t.id}>
                  {generatingId === t.id ? "Generating…" : "Generate"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  </div>
);
}

// ————————————————————————————————
// Sub‑components
// ————————————————————————————————
function CapabilityCard({ capability, onInteractiveClick }) {
  const [open, setOpen] = React.useState(false);
  const [copiedIdx, setCopiedIdx] = React.useState(null);
  const Icon = capability.icon;

  const copy = async (text, i) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIdx(i);
      setTimeout(() => setCopiedIdx(null), 1200);
    } catch {}
  };

  return (
    <Card className="group h-full hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex items-start gap-3">
          <div className="rounded-xl border p-2">
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-lg leading-tight">{capability.title}</CardTitle>
            <div className="mt-1 flex flex-wrap gap-2">
              {capability.tags.map(t => <Pill key={t} label={t} />)}
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground">{capability.summary}</p>
        <div className="mt-3">
          {capability.interactive ? (
            <Button className="gap-2 mb-2" onClick={() => (onInteractiveClick && onInteractiveClick(capability.id))}>
              <Rocket className="h-4 w-4"/>
              Launch Tool
            </Button>
          ) : null}
          <Button variant="ghost" size="sm" className="gap-2" onClick={() => setOpen(o => !o)}>
            <MousePointerClick className="h-4 w-4"/>
            {open ? "Hide details" : "Show details"}
          </Button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
                <div className="mt-3 text-sm leading-relaxed space-y-3">
                  <p>{capability.details}</p>
                  {(capability.examples && capability.examples.length) ? (
                    <div>
                      <div className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Examples</div>
                      <ul className="space-y-2 list-disc pl-6">
                        {capability.examples.map((e, i) => <li key={i}>{e}</li>)}
                      </ul>
                    </div>
                  ) : null}
                  {(capability.prompts && capability.prompts.length) ? (
                    <div>
                      <div className="text-xs uppercase tracking-wide text-muted-foreground mb-2">Try it — Example prompts</div>
                      <ul className="space-y-2">
                        {capability.prompts.map((p, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <code className="flex-1 text-xs rounded-md bg-muted px-2 py-1 whitespace-pre-wrap">{p}</code>
                            <Button variant="outline" size="icon" aria-label="Copy prompt" onClick={()=>copy(p, i)} className="shrink-0">
                              {copiedIdx === i ? <Check className="h-4 w-4"/> : <ClipboardCopy className="h-4 w-4"/>}
                            </Button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}

// Make the component available globally
window.GPT5CapabilityExplorer = GPT5CapabilityExplorer;
