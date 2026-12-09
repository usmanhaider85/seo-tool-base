import React from 'react';
import {
  AlignLeft,
  Bot,
  Code2,
  FileText,
  Hash,
  Network,
  Search,
  Share2,
  ShieldCheck,
  Type,
} from 'lucide-react';
import type { SeoToolMeta } from '../../types/seo';

interface ToolIconProps {
  name: SeoToolMeta['iconName'];
  className?: string;
}

export const ToolIcon: React.FC<ToolIconProps> = ({ name, className = 'w-5 h-5' }) => {
  switch (name) {
    case 'Type':
      return <Type className={className} aria-hidden="true" />;
    case 'AlignLeft':
      return <AlignLeft className={className} aria-hidden="true" />;
    case 'Hash':
      return <Hash className={className} aria-hidden="true" />;
    case 'FileText':
      return <FileText className={className} aria-hidden="true" />;
    case 'Search':
      return <Search className={className} aria-hidden="true" />;
    case 'Bot':
      return <Bot className={className} aria-hidden="true" />;
    case 'Network':
      return <Network className={className} aria-hidden="true" />;
    case 'Code2':
      return <Code2 className={className} aria-hidden="true" />;
    case 'Share2':
      return <Share2 className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    default:
      return <Search className={className} aria-hidden="true" />;
  }
};
