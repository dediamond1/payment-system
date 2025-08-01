'use client';

import Script from 'next/script';
import { toast } from 'sonner';

interface SumUpScriptProps {
  onInitialized: () => void;
}

export const SumUpScript = ({ onInitialized }: SumUpScriptProps) => {
  const initializeSumUpSwift = async () => {
    if (!window.SumUp || !process.env.NEXT_PUBLIC_SUMUP_API_KEY) {
      throw new Error('SumUp SDK not loaded or API key missing');
    }

    try {
      await window.SumUp.swift.init({
        publicKey: process.env.NEXT_PUBLIC_SUMUP_API_KEY,
      });
      onInitialized();
    } catch (error) {
      console.error('SumUp initialization error:', error);
      throw error;
    }
  };

  return (
    <Script
      src="https://gateway.sumup.com/swift-sdk/v1/sumup-swift.js"
      strategy="afterInteractive"
      onLoad={() => {
        console.log('SumUp Swift script loaded');
        initializeSumUpSwift().catch(() => {
          toast.error('Failed to initialize payment system');
        });
      }}
      onError={() => {
        console.error('Failed to load SumUp Swift');
        toast.error('Failed to load payment processor. Please refresh the page.');
      }}
    />
  );
};
