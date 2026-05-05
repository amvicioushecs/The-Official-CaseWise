import React from 'react';
import { Handle, Position } from 'reactflow';
import { Quote } from 'lucide-react';

interface SourceNodeProps {
  data: {
    label: string;
    source?: string;
  };
}

const SourceNode: React.FC<SourceNodeProps> = ({ data }) => {
  return (
    <div className="px-4 py-4 bg-black text-white border-2 border-black max-w-[250px] shadow-[8px_8px_0px_0px_#ccc]">
      <div className="flex items-center gap-2 mb-2">
        <Quote size={12} className="text-gray-400" />
        <div className="text-[10px] uppercase font-black tracking-widest text-gray-400">
          Source Snippet
        </div>
      </div>
      <div className="font-bold text-xs italic leading-relaxed text-gray-200">
        "{data.label}"
      </div>
      {data.source && (
        <div className="text-[9px] mt-2 font-black text-gray-500 uppercase tracking-tighter">
          Ref: {data.source}
        </div>
      )}

      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-white !rounded-none !border-2 !border-black"
      />
    </div>
  );
};

export default SourceNode;
