import { shareRoute } from '@/lib/shared-link';

export function redirectSystemPath({ path }: { path: string; initial: boolean }): string {
  return shareRoute(path);
}
