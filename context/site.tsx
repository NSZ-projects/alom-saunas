'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';

type SiteContextValue = {
  closePrivacy: () => void;
  openPrivacy: () => void;
  privacyOpen: boolean;
  selectProduct: (label: string) => void;
  /** Product the visitor clicked through from, used to prime the enquiry form. */
  selectedProduct: string;
};

const SiteContext = createContext<SiteContextValue | null>(null);

interface SiteProviderProps {
  children: React.ReactNode;
}

export const SiteProvider = ({ children }: SiteProviderProps) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const closePrivacy = useCallback(() => setPrivacyOpen(false), []);
  const openPrivacy = useCallback(() => setPrivacyOpen(true), []);
  const selectProduct = useCallback((label: string) => setSelectedProduct(label), []);

  const value = useMemo(
    () => ({ closePrivacy, openPrivacy, privacyOpen, selectProduct, selectedProduct }),
    [closePrivacy, openPrivacy, privacyOpen, selectProduct, selectedProduct],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) throw new Error('useSite must be used inside a SiteProvider');
  return context;
};
