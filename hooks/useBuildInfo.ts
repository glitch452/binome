import { type BuildInfo, getRunningBuildInfo } from '@/lib/build-info';

// eslint-disable-next-line @eslint-react/no-unnecessary-use-prefix -- intentional hook seam: components consume build info via a hook (mocked in component tests) so the source can become stateful without touching call sites
export function useBuildInfo(): BuildInfo | null {
  return getRunningBuildInfo();
}
