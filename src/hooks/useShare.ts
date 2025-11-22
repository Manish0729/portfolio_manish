'use client';

import { useState } from 'react';

interface UseShareProps {
  title: string;
  text: string;
  url: string;
}

interface UseShareReturn {
  handleShare: () => Promise<void>;
  didCopy: boolean;
}

export function useShare({ title, text, url }: UseShareProps): UseShareReturn {
  const [didCopy, setDidCopy] = useState(false);

  const handleShare = async () => {
    try {
      // Check if Web Share API is available
      if (navigator.share) {
        await navigator.share({
          title,
          text,
          url,
        });
      } else {
        // Fallback: Copy to clipboard
        await copyToClipboard(url);
      }
    } catch (error) {
      // Handle errors (user cancelled share, clipboard permission denied, etc.)
      console.warn('Share failed:', error);
      
      // Try clipboard fallback if Web Share API failed
      if (navigator.share) {
        try {
          await copyToClipboard(url);
        } catch (clipboardError) {
          console.error('Clipboard fallback also failed:', clipboardError);
        }
      }
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      // Check if we're in a secure context and clipboard API is available
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        setDidCopy(true);
        
        // Reset the didCopy state after 3 seconds
        setTimeout(() => {
          setDidCopy(false);
        }, 3000);
      } else {
        // Fallback for non-secure contexts or older browsers
        await fallbackCopyToClipboard(text);
      }
    } catch (error) {
      console.warn('Clipboard API failed, trying fallback:', error);
      await fallbackCopyToClipboard(text);
    }
  };

  const fallbackCopyToClipboard = async (text: string) => {
    try {
      // Create a temporary textarea element
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-999999px';
      textArea.style.top = '-999999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      
      // Execute the copy command
      const successful = document.execCommand('copy');
      document.body.removeChild(textArea);
      
      if (successful) {
        setDidCopy(true);
        setTimeout(() => {
          setDidCopy(false);
        }, 3000);
      } else {
        console.warn('Fallback copy failed, but continuing without error');
        // Don't throw error, just log it
      }
    } catch (error) {
      console.error('All copy methods failed:', error);
      // You could show a different error message here
    }
  };

  return {
    handleShare,
    didCopy,
  };
}
