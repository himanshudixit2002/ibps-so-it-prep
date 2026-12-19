import {
  Binary,
  BookOpen,
  Brain,
  Calculator,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Landmark,
  MonitorCog,
  Network,
  PenLine,
  ShieldCheck,
  Warehouse,
  Workflow,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Binary,
  BookOpen,
  Brain,
  Calculator,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Globe,
  Landmark,
  MonitorCog,
  Network,
  PenLine,
  ShieldCheck,
  Warehouse,
  Workflow,
};

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const C = map[name] ?? BookOpen;
  return <C {...props} />;
}
