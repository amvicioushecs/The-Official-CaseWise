import React, { memo } from 'react';
import { Handle, Position, NodeToolbar, useReactFlow, type NodeProps, type Node } from '@xyflow/react';
import { Trash2, ShieldAlert } from 'lucide-react';

export type AdministrativeNodeData = {
  label: string;
  precedent: string;
  actionSuggested?: string;
};

export type AdministrativeNode = Node<AdministrativeNodeData, 'administrative'>;

const AdministrativeNode = ({ id, data, selected }: NodeProps<AdministrativeNode>) => {
  const { deleteElements } = useReactFlow();

  return (
    <>
      <NodeToolbar isVisible={selected} position={Position.Top}>
        <button 
          onClick={() => deleteElements({ nodes: [{ id }] })}
          className="p-2 bg-red-600 border-2 border-black text-white hover:bg-red-700 transition-colors shadow-[4px_4px_0px_0px_#000]"
          title="Delete Node"
        >
          <Trash2 size={16} />
        </button>
      </NodeToolbar>
      <div className="px-4 py-3 shadow-2xl bg-[#FACC15] border-2 border-black text-black min-w-[220px]">
        <div className="flex items-center gap-2 mb-1">
          <ShieldAlert size={14} className="text-black" />
          <div className="text-[10px] uppercase font-black tracking-widest text-black/70">
            Administrative Trap
          </div>
        </div>
        <div className="font-black text-sm leading-tight uppercase tracking-tight italic">
          {data.label}
        </div>
        <div className="text-[10px] mt-2 pt-2 border-t border-black/20 text-black font-bold uppercase italic opacity-80 leading-tight">
          Ref: {data.precedent}
        </div>
        
        {data.actionSuggested && (
          <div className="mt-2 bg-black text-[#FACC15] p-2 text-[9px] font-black uppercase tracking-tighter leading-none">
            Counter-Logic: {data.actionSuggested}
          </div>
        )}

        {/* Connection Handles */}
        <Handle
          type="target"
          position={Position.Top}
          className="!w-3 !h-3 !bg-black !rounded-none !border-2 !border-white"
        />
        <Handle
          type="source"
          position={Position.Bottom}
          className="!w-3 !h-3 !bg-black !rounded-none !border-2 !border-white"
        />
      </div>
    </>
  );
};

export default memo(AdministrativeNode);
