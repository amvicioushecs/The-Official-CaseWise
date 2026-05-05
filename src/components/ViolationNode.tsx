import React, { memo } from 'react';
import { Handle, Position, NodeToolbar, useReactFlow, type NodeProps, type Node } from '@xyflow/react';
import { Trash2 } from 'lucide-react';

export type ViolationNodeData = {
  label: string;
  precedent: string;
  amendment?: string;
};

export type ViolationNode = Node<ViolationNodeData, 'violation'>;

const ViolationNode = ({ id, data, selected }: NodeProps<ViolationNode>) => {
  const { deleteElements } = useReactFlow();

  return (
    <>
      <NodeToolbar isVisible={selected} position={Position.Top}>
        <button 
          onClick={() => deleteElements({ nodes: [{ id }] })}
          className="p-2 bg-red-600 border-2 border-black text-white hover:bg-red-700 transition-colors shadow-[4px_4px_0px_0px_#000]"
          title="Delete Violation"
        >
          <Trash2 size={16} />
        </button>
      </NodeToolbar>
      <div className="px-4 py-3 shadow-2xl bg-red-900 border-2 border-black text-white min-w-[200px]">
        <div className="text-[10px] uppercase font-black tracking-widest text-red-300 mb-1">
          Constitutional Breach
        </div>
        <div className="font-black text-base leading-tight uppercase italic tracking-tighter">
          {data.label}
        </div>
        <div className="text-[10px] mt-2 pt-2 border-t border-red-800 text-red-100 font-bold uppercase italic opacity-80">
          Precedent: {data.precedent}
        </div>
        
        {data.amendment && (
          <div className="mt-1 text-[9px] text-red-200 font-black tracking-widest">
            VIA {data.amendment}
          </div>
        )}

        {/* Connection Handles */}
        <Handle
          type="target"
          position={Position.Top}
          className="!w-3 !h-3 !bg-black !rounded-none !border-2 !border-red-400"
        />
        <Handle
          type="source"
          position={Position.Bottom}
          className="!w-3 !h-3 !bg-black !rounded-none !border-2 !border-red-400"
        />
      </div>
    </>
  );
};

export default memo(ViolationNode);
