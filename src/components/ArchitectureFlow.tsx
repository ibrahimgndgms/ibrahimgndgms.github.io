import { ArrowRight } from 'lucide-react';
import type { ArchNode, Language } from '../types/portfolio';

interface ArchitectureFlowProps {
  nodes: ArchNode[];
  lang: Language;
}

export function ArchitectureFlow({ nodes, lang }: ArchitectureFlowProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:items-stretch lg:gap-2.5">
      {nodes.map((node, idx) => {
        const isCore = node.layer === 'core' || node.layer === 'service';
        return (
          <div key={`${node.label}-${idx}`} className="flex flex-1 items-center gap-2.5">
            <div
              className={`flex h-full w-full flex-col justify-center rounded-lg border px-3.5 py-3 ${
                isCore
                  ? 'border-[#0070F2]/30 bg-[#F4F9FF] text-neutral-900 dark:border-[#4DA3FF]/30 dark:bg-[#0070F2]/10 dark:text-neutral-100'
                  : 'border-neutral-200 bg-white text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100'
              }`}
            >
              <div className="font-mono text-[13px] font-semibold leading-snug text-neutral-950 dark:text-white">
                {node.label}
              </div>
              <div className="mt-1 text-xs leading-snug text-neutral-500 dark:text-neutral-400">
                {node.sublabel[lang]}
              </div>
            </div>
            {idx < nodes.length - 1 && (
              <ArrowRight
                className="hidden h-4 w-4 shrink-0 text-neutral-400 lg:block dark:text-neutral-600"
                aria-hidden="true"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
