import { FlagStateProvider, MaintenanceNotice } from '@/features/feature-flags';
import { WorkspaceShellContainer } from '@/features/workspace';

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FlagStateProvider>
      <MaintenanceNotice />
      <WorkspaceShellContainer>{children}</WorkspaceShellContainer>
    </FlagStateProvider>
  );
}
