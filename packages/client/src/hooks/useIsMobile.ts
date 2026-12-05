import { useMediaQuery } from './useMediaQuery'

/**
 * Detects portrait (mobile) vs landscape (desktop) orientation.
 * Portrait = mobile layout (single column), Landscape = desktop layout (two columns).
 */
export function useIsMobile() {
  return useMediaQuery('(orientation: portrait)')
}
