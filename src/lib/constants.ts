import { type Edge, MarkerType, type Node } from '@xyflow/react';

export type CaseNodeData = {
  label: string;
  source?: string;
  description?: string;
  precedent?: string;
  amendment?: string;
  actionSuggested?: string;
};

export const initialNodes: Node<CaseNodeData>[] = [
  { 
    id: 's1', 
    type: 'source', 
    data: { 
      label: 'The judge must view the evidence through the prism of the substantive evidentiary burden.',
      source: 'Anderson v. Liberty Lobby, 477 U.S. 242'
    }, 
    position: { x: 400, y: 50 }
  },
  { 
    id: 'r1', 
    type: 'constitutional', 
    data: { 
      label: '7th Amendment', 
      description: 'Right to Trial by Jury in Civil Cases' 
    }, 
    position: { x: 100, y: 250 }
  },
  { 
    id: 'v1', 
    type: 'violation', 
    data: { 
      label: 'Judicial Fact-Weighing', 
      precedent: 'Anderson v. Liberty',
      amendment: '7th Amendment'
    }, 
    position: { x: 450, y: 300 } 
  },
  { 
    id: 's2', 
    type: 'source', 
    data: { 
      label: 'Credibility determinations, the weighing of the evidence, and the drawing of legitimate inferences from the facts are jury functions.',
      source: 'Anderson v. Liberty (Dissent)'
    }, 
    position: { x: 750, y: 150 }
  },
];

export const initialEdges: Edge[] = [
  { 
    id: 'e-s1-v1', 
    source: 's1', 
    target: 'v1', 
    animated: true,
    label: 'Detection Triggered',
    style: { stroke: '#E11D48', strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#E11D48' }
  },
  { 
    id: 'e-r1-v1', 
    source: 'r1', 
    target: 'v1',
    style: { stroke: '#EAB308', strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#EAB308' }
  },
  { 
    id: 'e-s2-v1', 
    source: 's2', 
    target: 'v1',
    label: 'Conflict Identified',
    style: { stroke: '#EF4444', strokeDasharray: '5,5' },
  },
];
