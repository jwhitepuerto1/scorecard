import { useMemo } from 'react';

export interface PrefilledIdentity {
  firstName: string;
  lastName: string;
  email: string;
}

/**
 * Reads first_name/last_name/email from the URL query string, populated by an
 * upstream Mautic landing-page form's redirect action. Returns null unless all
 * three are present, so the lead capture screen only skips asking again when
 * it has a complete identity to work with.
 */
export function useLeadIdentity(): PrefilledIdentity | null {
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const firstName = params.get('first_name');
    const lastName = params.get('last_name');
    const email = params.get('email');

    if (!firstName || !lastName || !email) return null;

    return { firstName, lastName, email };
  }, []);
}
