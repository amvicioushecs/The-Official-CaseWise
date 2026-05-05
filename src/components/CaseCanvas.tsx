import React from 'react';
import { 
  ReactFlow,
  Background, 
  Controls, 
  MiniMap,
  type Edge,
  BackgroundVariant,
  type Node,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  type EdgeMouseHandler
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import ViolationNode from './ViolationNode';
import SourceNode from './SourceNode';
import RootNode from './RootNode';
import AdministrativeNode from './AdministrativeNode';
import { CaseNodeData } from '../lib/constants';

const nodeTypes = {
  violation: ViolationNode,
  source: SourceNode,
  constitutional: RootNode,
  administrative: AdministrativeNode,
};

const defaultEdgeOptions = {
  labelStyle: { 
    fill: '#000', 
    fontWeight: 900, 
    fontSize: 10, 
    textTransform: 'uppercase' as const,
    fontFamily: 'Archivo, sans-serif'
  },
  labelBgPadding: [8, 4] as [number, number],
  labelBgBorderRadius: 0,
  labelBgStyle: { 
    fill: '#fff', 
    fillOpacity: 1, 
    stroke: '#000', 
    strokeWidth: 2 
  },
};

interface CaseCanvasProps {
  nodes: Node<CaseNodeData>[];
  edges: Edge[];
  onNodesChange: OnNodesChange<Node<CaseNodeData>>;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
  onEdgeClick?: EdgeMouseHandler;
}

export default function CaseCanvas({ 
  nodes, 
  edges, 
  onNodesChange, 
  onEdgesChange, 
  onConnect,
  onEdgeClick
}: CaseCanvasProps) {
  return (
    <div className="w-full h-full" style={{ backgroundColor: '#efebe3', borderColor: '#e3e6eb' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onEdgeClick={onEdgeClick}
        nodeTypes={nodeTypes}
        defaultEdgeOptions={defaultEdgeOptions}
        fitView
      >
        <Background color="#8c8a82" gap={20} variant={BackgroundVariant.Dots} />
        <Controls showInteractive={false} className="!border-2 !border-black !shadow-none !rounded-none overflow-hidden" />
        <MiniMap 
          nodeStrokeWidth={3} 
          zoomable 
          pannable 
          className="!border-2 !border-black !bg-white !rounded-none shadow-xl"
          nodeColor={(n) => {
            if (n.type === 'violation') return '#7f1d1d';
            if (n.type === 'administrative') return '#FACC15';
            if (n.type === 'source') return '#000';
            if (n.type === 'constitutional') return '#EAB308';
            return '#eee';
          }}
        />
      </ReactFlow>
    </div>
  );
}
