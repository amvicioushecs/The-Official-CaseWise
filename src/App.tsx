import React, { useState, useCallback } from 'react';
import { 
  addEdge, 
  useNodesState, 
  useEdgesState, 
  Connection, 
  MarkerType 
} from 'reactflow';
import CaseCanvas from './components/CaseCanvas';
import { Shield, FileText, Info, AlertTriangle, Search, Loader2 } from 'lucide-react';
import { initialNodes, initialEdges, CaseNodeData } from './lib/constants';
import { auditText } from './lib/gemini';
import { runDeterministicAudit } from './lib/auditEngine';
import { Node, Edge } from 'reactflow';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [auditInput, setAuditInput] = useState('');
  const [isAuditing, setIsAuditing] = useState(false);
  const [nodes, setNodes, onNodesChange] = useNodesState<CaseNodeData>(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ ...params, animated: true }, eds)),
    [setEdges]
  );

  const handleAudit = async () => {
    if (!auditInput.trim()) return;
    
    setIsAuditing(true);
    
    // 1. Run Deterministic Audit First
    const deterministicFindings = runDeterministicAudit(auditInput);
    
    // 2. Run Gemini Audit for Context
    const aiResult = await auditText(auditInput);
    
    const sourceId = `s-${Date.now()}`;
    const newNode: Node<CaseNodeData> = {
      id: sourceId,
      type: 'source',
      data: { label: auditInput, source: 'User Audit Input' },
      position: { x: Math.random() * 400 + 400, y: Math.random() * 400 },
    };
    
    let nodesToAdd: Node<CaseNodeData>[] = [newNode];
    let edgesToAdd: Edge[] = [];

    // Prioritize Deterministic Findings
    if (deterministicFindings.length > 0) {
      deterministicFindings.forEach((finding, index) => {
        const violationId = `v-${Date.now()}-${index}`;
        const vNode: Node<CaseNodeData> = {
          id: violationId,
          type: 'violation',
          data: { 
            label: finding.violation_detected, 
            precedent: finding.precedent_reference,
            amendment: finding.amendment
          },
          position: { x: newNode.position.x + (index * 50), y: newNode.position.y + 200 + (index * 20) },
        };
        
        nodesToAdd.push(vNode);
        edgesToAdd.push({
          id: `e-${sourceId}-${violationId}`,
          source: sourceId,
          target: violationId,
          animated: true,
          label: 'ROOT CODE VIOLATION',
          style: { stroke: '#E11D48', strokeWidth: 3 },
          markerEnd: { type: MarkerType.ArrowClosed, color: '#E11D48' }
        });
      });
    } else if (aiResult) {
      // Fallback to AI results if no deterministic match
      const violationId = `v-ai-${Date.now()}`;
      const vNode: Node<CaseNodeData> = {
        id: violationId,
        type: 'violation',
        data: { 
          label: aiResult.violationType, 
          precedent: aiResult.precedent,
          amendment: aiResult.amendment
        },
        position: { x: newNode.position.x + 50, y: newNode.position.y + 200 },
      };
      
      nodesToAdd.push(vNode);
      edgesToAdd.push({
        id: `e-${sourceId}-${violationId}`,
        source: sourceId,
        target: violationId,
        animated: true,
        label: 'Detected Breach (AI)',
        style: { stroke: '#E11D48', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: '#E11D48' }
      });
    }

    setNodes((nds) => nds.concat(nodesToAdd));
    setEdges((eds) => eds.concat(edgesToAdd));
    setAuditInput('');
    setIsAuditing(false);
  };

  return (
    <div className="flex h-screen w-screen bg-[#F3F4F6] text-black overflow-hidden font-archivo">
      {/* Sidebar */}
      {isSidebarOpen && (
        <div className="w-80 h-full bg-white border-r-2 border-black flex flex-col z-20">
          <div className="p-6 border-b-2 border-black text-white" style={{ backgroundColor: '#38405f' }}>
            <h1 className="text-2xl font-black tracking-tighter uppercase italic" style={{ color: '#a69a9a' }}>CaseWise</h1>
            <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest font-bold">Relational Intelligence Engine</p>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-6" style={{ backgroundColor: '#cdcbc4', borderColor: '#807f79' }}>
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-2">
                <Search size={14} /> Audit New Snippet
              </h2>
              <div className="space-y-2">
                <textarea 
                  value={auditInput}
                  onChange={(e) => setAuditInput(e.target.value)}
                  className="w-full h-24 p-2 border-2 border-black text-xs font-bold focus:outline-none resize-none bg-white font-archivo"
                  placeholder="PASTE LEGAL TEXT HERE..."
                ></textarea>
                <button 
                  onClick={handleAudit}
                  disabled={isAuditing}
                  className="w-full p-2 text-white border-2 border-black hover:bg-gray-800 disabled:bg-gray-500 transition-colors text-xs font-black uppercase flex items-center justify-center gap-2"
                  style={{ backgroundColor: '#67676a' }}
                >
                  {isAuditing ? <Loader2 size={14} className="animate-spin" /> : null}
                  {isAuditing ? 'Auditing...' : 'Run Constitutional Audit'}
                </button>
              </div>
            </section>

            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-2">
                <Shield size={14} /> Audit Controls
              </h2>
              <div className="space-y-2">
                <button className="w-full p-2 border-2 border-black hover:bg-black hover:text-white transition-colors text-xs font-bold uppercase text-left flex items-center gap-2">
                  <div className="w-2 h-2 bg-yellow-400"></div> Scan for 7th Amendment
                </button>
                <button className="w-full p-2 border-2 border-black hover:bg-black hover:text-white transition-colors text-xs font-bold uppercase text-left flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-600"></div> Detect Fact-Weighing
                </button>
                <button className="w-full p-2 border-2 border-black hover:bg-black hover:text-white transition-colors text-xs font-bold uppercase text-left flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500"></div> Trace Evidence Chain
                </button>
              </div>
            </section>

            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-gray-500 mb-3 flex items-center gap-2">
                <Info size={14} /> Legend
              </h2>
              <div className="space-y-2 text-[10px] font-bold uppercase">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-black"></div> Source Snippet
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 border border-yellow-500"></div> Amendment Root
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-900 border border-black"></div> Constitutional Breach
                </div>
              </div>
            </section>
          </div>

          <div className="p-4 border-t-2 border-black" style={{ backgroundColor: '#384162' }}>
            <div className="flex items-center gap-2 text-red-600 font-bold text-xs uppercase">
              <AlertTriangle size={14} /> {nodes.filter(n => n.type === 'violation').length} Breaches Detected
            </div>
          </div>
        </div>
      )}

      {/* Main Canvas Area */}
      <div className="flex-1 relative h-full">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="absolute top-4 left-4 z-10 p-2 bg-white border-2 border-black hover:bg-black hover:text-white transition-colors flex items-center justify-center shadow-[4px_4px_0px_0px_#000]"
        >
          {isSidebarOpen ? <Search size={20} /> : <FileText size={20} />}
        </button>
        <CaseCanvas 
          nodes={nodes} 
          edges={edges} 
          onNodesChange={onNodesChange} 
          onEdgesChange={onEdgesChange} 
          onConnect={onConnect} 
        />
      </div>
    </div>
  );
}

export default App;
