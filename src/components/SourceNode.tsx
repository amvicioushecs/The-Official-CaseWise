import React, { memo } from 'react';
import { Handle, Position, NodeResizer, NodeToolbar, useReactFlow, type NodeProps, type Node } from '@xyflow/react';
import { Quote, Trash2 } from 'lucide-react';

export type SourceNodeData = {
  label: string;
  source?: string;
};

export type SourceNode = Node<SourceNodeData, 'source'>;

const SourceNode = ({ id, data, selected }: NodeProps<SourceNode>) => {
  const { deleteElements } = useReactFlow();

  return (
    <>
      <NodeResizer 
        minWidth={200} 
        minHeight={100} 
        isVisible={selected} 
        lineStyle={{ border: '2px solid black' }}
        handleStyle={{ width: 8, height: 8, background: 'black', borderRadius: 0 }}
      />
      <NodeToolbar isVisible={selected} position={Position.Top}>
        <button 
          onClick={() => deleteElements({ nodes: [{ id }] })}
          className="p-2 bg-red-600 border-2 border-black text-white hover:bg-red-700 transition-colors shadow-[4px_4px_0px_0px_#000]"
          title="Delete Source"
        >
          <Trash2 size={16} />
        </button>
      </NodeToolbar>
      <div className="px-4 py-4 bg-black text-white border-2 border-black w-full h-full shadow-[8px_8px_0px_0px_#ccc] overflow-hidden flex flex-col">
        <div className="flex items-center gap-2 mb-2 shrink-0">
          <Quote size={12} className="text-gray-400" />
          <div className="text-[10px] uppercase font-black tracking-widest text-gray-400">
            Source Snippet
          </div>
        </div>
        <div className="font-bold text-xs italic leading-relaxed text-gray-200 flex-1 overflow-y-auto pr-2 custom-scrollbar">
          "{data.label}"
        </div>
        {data.source && (
          <div className="text-[9px] mt-2 font-black text-gray-500 uppercase tracking-tighter shrink-0 border-t border-gray-800 pt-2">
            Ref: {data.source}
          </div>
        )}

        <Handle
          type="source"
          position={Position.Bottom}
          className="!w-3 !h-3 !bg-white !rounded-none !border-2 !border-black"
        />
      </div>
    </>
  );
};

export default memo(SourceNode);
