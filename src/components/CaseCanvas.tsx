import React from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  Connection,
  Edge,
  BackgroundVariant,
  Node,
  OnNodesChange,
  OnEdgesChange,
  OnConnect
} from 'reactflow';
import 'reactflow/dist/style.css';

import ViolationNode from './ViolationNode';
import SourceNode from './SourceNode';
import RootNode from './RootNode';
import { CaseNodeData } from '../lib/constants';

const nodeTypes = {
  violation: ViolationNode,
  source: SourceNode,
  constitutional: RootNode,
};

interface CaseCanvasProps {
  nodes: Node<CaseNodeData>[];
  edges: Edge[];
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: OnConnect;
}

export default function CaseCanvas({ 
  nodes, 
  edges, 
  onNodesChange, 
  onEdgesChange, 
  onConnect 
}: CaseCanvasProps) {
  return (
    <div className="w-full h-full" style={{ backgroundColor: '#efebe3', borderColor: '#e3e6eb' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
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
            if (n.type === 'source') return '#000';
            if (n.type === 'constitutional') return '#EAB308';
            return '#eee';
          }}
        />
      </ReactFlow>
    </div>
  );
}
