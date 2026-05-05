import React from 'react';
import { Handle, Position } from 'reactflow';
import { Gavel } from 'lucide-react';

interface RootNodeProps {
  data: {
    label: string;
    description?: string;
  };
}

const RootNode: React.FC<RootNodeProps> = ({ data }) => {
  return (
    <div className="px-6 py-4 bg-white border-[3px] border-yellow-500 shadow-xl min-w-[180px]">
      <div className="flex items-center gap-2 mb-1">
        <Gavel size={14} className="text-yellow-600" />
        <div className="text-[10px] uppercase font-black tracking-widest text-yellow-600">
          Constitutional Root
        </div>
      </div>
      <div className="font-black text-lg uppercase tracking-tight leading-none italic">
        {data.label}
      </div>
      {data.description && (
        <div className="text-[9px] mt-2 font-bold text-gray-500 uppercase">
          {data.description}
        </div>
      )}

      <Handle
        type="target"
        position={Position.Top}
        className="!w-3 !h-3 !bg-yellow-500 !rounded-none !border-2 !border-white"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="!w-3 !h-3 !bg-yellow-500 !rounded-none !border-2 !border-white"
      />
    </div>
  );
};

export default RootNode;
