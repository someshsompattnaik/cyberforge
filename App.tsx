import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star, Command } from 'lucide-react';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { CommandPalette } from './components/layout/CommandPalette';
import { LiveBackground } from './components/common/LiveBackground';
import { LandingPage } from './components/landing/LandingPage';
import { TOOLS_LIST, getCategoryAccentText } from './data/tools';
import type { ToolCategory } from './types';

// SecOps Tools
import { SiemQueryForge } from './components/tools/SecOps/SiemQueryForge';
import { IocExtractorDefanger } from './components/tools/SecOps/IocExtractorDefanger';
import { WiresharkFilterStudio } from './components/tools/SecOps/WiresharkFilterStudio';
import { SnortRuleCrafter } from './components/tools/SecOps/SnortRuleCrafter';
import { CveThreatIntel } from './components/tools/SecOps/CveThreatIntel';

// Offensive & Diagnostic Tools
import { ReverseShellStudio } from './components/tools/Offensive/ReverseShellStudio';
import { CommandCrafter } from './components/tools/Offensive/CommandCrafter';
import { CryptoDecoderWorkbench } from './components/tools/Offensive/CryptoDecoderWorkbench';
import { RegexSecurityScanner } from './components/tools/Offensive/RegexSecurityScanner';
import { TextTransformerWorkbench } from './components/tools/Offensive/TextTransformerWorkbench';

// Cloud Tools
import { AwsIamPolicyForge } from './components/tools/Cloud/AwsIamPolicyForge';
import { SecurityHeadersForge } from './components/tools/Cloud/SecurityHeadersForge';
import { DockerfileHardener } from './components/tools/Cloud/DockerfileHardener';
import { K8sSecurityHardener } from './components/tools/Cloud/K8sSecurityHardener';
import { K8sRbacGenerator } from './components/tools/Cloud/K8sRbacGenerator';

// Networking Tools
import { SubnetCalculator } from './components/tools/Networking/SubnetCalculator';
import { MacVendorLookup } from './components/tools/Networking/MacVendorLookup';
import { PortEncyclopedia } from './components/tools/Networking/PortEncyclopedia';
import { CiscoConfigGenerator } from './components/tools/Networking/CiscoConfigGenerator';

// SysAdmin Tools
import { ActiveDirectoryForge } from './components/tools/SysAdmin/ActiveDirectoryForge';
import { ChmodCalculator } from './components/tools/SysAdmin/ChmodCalculator';
import { CrontabVisualizer } from './components/tools/SysAdmin/CrontabVisualizer';
import { LinuxHardeningGuide } from './components/tools/SysAdmin/LinuxHardeningGuide';

const PINNED_STORAGE_KEY = 'cyberforge.pinned.tools';

export function App() {
  const [view, setView] = useState<'landing' | 'dashboard'>('landing');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'all'>('all');
  const [selectedToolId, setSelectedToolId] = useState<string>('siem-forge');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [recentToolIds, setRecentToolIds] = useState<string[]>(['siem-forge']);
  const [pinnedToolIds, setPinnedToolIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PINNED_STORAGE_KEY);
      return saved ? JSON.parse(saved) : ['siem-forge', 'subnet-calc'];
    } catch {
      return ['siem-forge', 'subnet-calc'];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(pinnedToolIds));
    } catch {
      // Ignore storage failures
    }
  }, [pinnedToolIds]);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const currentTool = TOOLS_LIST.find((t) => t.id === selectedToolId) || TOOLS_LIST[0];

  const selectTool = (toolId: string) => {
    setSelectedToolId(toolId);
    setRecentToolIds((prev) => [toolId, ...prev.filter((id) => id !== toolId)].slice(0, 4));
  };

  const handleEnterDashboard = (toolId?: string) => {
    if (toolId) {
      selectTool(toolId);
      const targetTool = TOOLS_LIST.find((t) => t.id === toolId);
      if (targetTool) {
        setSelectedCategory(targetTool.category);
      }
    }
    setView('dashboard');
  };

  const handleTogglePin = (toolId: string) => {
    setPinnedToolIds((prev) =>
      prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId]
    );
  };

  const renderActiveTool = () => {
    switch (selectedToolId) {
      // SecOps
      case 'siem-forge': return <SiemQueryForge />;
      case 'ioc-extractor': return <IocExtractorDefanger />;
      case 'wireshark-studio': return <WiresharkFilterStudio />;
      case 'snort-crafter': return <SnortRuleCrafter />;
      case 'cve-intel': return <CveThreatIntel />;

      // Offensive / Diagnostic
      case 'reverse-shell': return <ReverseShellStudio />;
      case 'command-crafter': return <CommandCrafter />;
      case 'crypto-decoder': return <CryptoDecoderWorkbench />;
      case 'regex-scanner': return <RegexSecurityScanner />;
      case 'text-transformer': return <TextTransformerWorkbench />;

      // Cloud
      case 'aws-iam': return <AwsIamPolicyForge />;
      case 'security-headers': return <SecurityHeadersForge />;
      case 'docker-hardener': return <DockerfileHardener />;
      case 'k8s-hardener': return <K8sSecurityHardener />;
      case 'k8s-rbac': return <K8sRbacGenerator />;

      // Networking
      case 'subnet-calc': return <SubnetCalculator />;
      case 'mac-lookup': return <MacVendorLookup />;
      case 'port-encyclopedia': return <PortEncyclopedia />;
      case 'cisco-config': return <CiscoConfigGenerator />;

      // SysAdmin
      case 'active-directory': return <ActiveDirectoryForge />;
      case 'chmod-calc': return <ChmodCalculator />;
      case 'crontab-visualizer': return <CrontabVisualizer />;
      case 'linux-hardening': return <LinuxHardeningGuide />;

      default: return <SiemQueryForge />;
    }
  };

  const isCurrentPinned = pinnedToolIds.includes(currentTool.id);
  const currentAccent = getCategoryAccentText(currentTool.category);

  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100">
      <LiveBackground intensity={view === 'landing' ? 'hero' : 'workbench'} />

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {view === 'landing' ? (
            <motion.div
              key="landing-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <LandingPage
                onEnterDashboard={handleEnterDashboard}
                onOpenCommandPalette={() => setIsCommandOpen(true)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="dashboard-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="flex h-screen flex-col text-zinc-100 overflow-hidden"
            >
              {/* Top Navigation */}
              <Navbar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                activeCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                selectedToolId={selectedToolId}
                onNavigateHome={() => setView('landing')}
                onOpenCommandPalette={() => setIsCommandOpen(true)}
                isSidebarCollapsed={isSidebarCollapsed}
                onToggleSidebar={() => setIsSidebarCollapsed((prev) => !prev)}
              />

              <div className="flex flex-1 overflow-hidden">
                {/* Left Sidebar */}
                <Sidebar
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  selectedToolId={selectedToolId}
                  onSelectTool={selectTool}
                  searchFilter={searchQuery}
                  pinnedToolIds={pinnedToolIds}
                  onTogglePin={handleTogglePin}
                  isCollapsed={isSidebarCollapsed}
                />

                {/* Main Work Area */}
                <main className="relative flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
                  <div className="relative z-10 mx-auto max-w-6xl space-y-5">
                  {/* Workspace Header Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-3.5">
                    <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono">
                      <button
                        onClick={() => setView('landing')}
                        className="hover:text-emerald-400 transition-colors"
                      >
                        CyberForge
                      </button>
                      <span>/</span>
                      <span className="capitalize">{currentTool.category}</span>
                      <span>/</span>
                      <span className={`font-semibold ${currentAccent}`}>{currentTool.name}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Recent quick switcher */}
                      {recentToolIds.length > 1 && (
                        <div className="hidden md:flex items-center gap-1 mr-1">
                          <span className="font-mono text-[10px] text-zinc-600 mr-1">RECENT:</span>
                          {recentToolIds
                            .filter((id) => id !== currentTool.id)
                            .slice(0, 2)
                            .map((id) => {
                              const t = TOOLS_LIST.find((item) => item.id === id);
                              if (!t) return null;
                              return (
                                <button
                                  key={id}
                                  onClick={() => selectTool(id)}
                                  className="rounded border border-white/[0.07] bg-zinc-900/70 px-2 py-0.5 text-[11px] text-zinc-400 hover:border-white/20 hover:text-zinc-200 transition-colors"
                                >
                                  {t.name}
                                </button>
                              );
                            })}
                        </div>
                      )}

                      <button
                        onClick={() => handleTogglePin(currentTool.id)}
                        className={`flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          isCurrentPinned
                            ? 'border-amber-500/30 bg-amber-500/10 text-amber-300'
                            : 'border-white/[0.08] bg-zinc-900/70 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                        }`}
                      >
                        <Star
                          className={`h-3 w-3 ${isCurrentPinned ? 'fill-amber-400 text-amber-400' : ''}`}
                        />
                        <span>{isCurrentPinned ? 'Pinned' : 'Pin'}</span>
                      </button>

                      <button
                        onClick={() => setIsCommandOpen(true)}
                        className="hidden sm:flex items-center gap-1 rounded-md border border-white/[0.08] bg-zinc-900/70 px-2 py-1 font-mono text-[10px] text-zinc-400 hover:border-white/20 hover:text-zinc-200 transition-colors"
                      >
                        <Command className="h-3 w-3 text-emerald-400" />
                        <span>K</span>
                      </button>
                    </div>
                  </div>

                  {/* Animated Active Tool View */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedToolId}
                      initial={{ opacity: 0, y: 12, scale: 0.992 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.995 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="workbench-stage"
                    >
                      {renderActiveTool()}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </main>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>

      {/* Global Command Palette */}
      <CommandPalette
        isOpen={isCommandOpen}
        onClose={() => setIsCommandOpen(false)}
        onSelectTool={handleEnterDashboard}
        onSelectCategory={setSelectedCategory}
        onNavigateHome={() => setView('landing')}
        currentView={view}
      />
    </div>
  );
}

export default App;
