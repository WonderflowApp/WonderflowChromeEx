import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { LogOut, ChevronDown, Home, Building2, Loader2 } from 'lucide-react';
import type { Database } from '../lib/database.types';
import TrackingLinksList from './TrackingLinksList';

type Workspace = Database['public']['Tables']['workspaces']['Row'];

export default function Dashboard() {
  const [workspaces, setWorkspaces] = useState<(Workspace & { role: string })[]>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState<(Workspace & { role: string }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [workspaceDropdownOpen, setWorkspaceDropdownOpen] = useState(false);

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  useEffect(() => {
    if (selectedWorkspace) {
      localStorage.setItem('selectedWorkspaceId', selectedWorkspace.id);
    }
  }, [selectedWorkspace]);

  const fetchWorkspaces = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('workspace_members')
        .select('workspace_id, role, workspaces(*)')
        .eq('user_id', user.id);

      if (error) throw error;

      const workspacesWithRoles = (data || []).map((item: any) => ({
        ...item.workspaces,
        role: item.role,
      }));

      setWorkspaces(workspacesWithRoles);

      if (workspacesWithRoles.length > 0) {
        const savedWorkspaceId = localStorage.getItem('selectedWorkspaceId');
        const savedWorkspace = workspacesWithRoles.find((w: any) => w.id === savedWorkspaceId);
        setSelectedWorkspace(savedWorkspace || workspacesWithRoles[0]);
      }
    } catch (error) {
      console.error('Error fetching workspaces:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  const handleWorkspaceSelect = (workspace: Workspace & { role: string }) => {
    setSelectedWorkspace(workspace);
    setWorkspaceDropdownOpen(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="/wonderflow-coloricon.png" alt="Wonderflow" className="w-9 h-9" />
              {workspaces.length > 0 && selectedWorkspace && (
                <div className="relative">
                  <button
                    onClick={() => setWorkspaceDropdownOpen(!workspaceDropdownOpen)}
                    className="flex items-center gap-2 px-3 py-1 bg-white text-gray-700 hover:text-gray-900 rounded-lg transition-colors text-sm"
                  >
                    <Building2 className="h-4 w-4" />
                    <span className="font-medium max-w-[150px] truncate">
                      {selectedWorkspace.name}
                    </span>
                    <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${workspaceDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {workspaceDropdownOpen && (
                    <div className="absolute top-full right-0 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto z-50">
                      {workspaces.map((workspace) => (
                        <button
                          key={workspace.id}
                          onClick={() => handleWorkspaceSelect(workspace)}
                          className={`w-full text-left px-4 py-2.5 hover:bg-gray-50 transition-colors ${
                            selectedWorkspace?.id === workspace.id ? 'bg-primary/10' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className={`font-medium truncate ${
                              selectedWorkspace?.id === workspace.id ? 'text-primary' : 'text-gray-900'
                            }`}>
                              {workspace.name}
                            </span>
                            <span className="text-[9px] px-1.5 py-0.5 bg-gray-100 text-gray-600 rounded-full uppercase font-semibold ml-2">
                              {workspace.role}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://app.wonderflow.io"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                title="Open App"
              >
                <Home className="w-4 h-4 text-gray-600" />
              </a>
              <button
                onClick={handleSignOut}
                className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                title="Sign out"
              >
                <LogOut className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-6 w-6 text-primary animate-spin" />
          </div>
        ) : !selectedWorkspace ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Select a workspace</p>
          </div>
        ) : (
          <TrackingLinksList workspaceId={selectedWorkspace.id} />
        )}
      </main>
    </div>
  );
}
