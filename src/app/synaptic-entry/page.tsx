'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { EntryScreen } from '@/components/ui/EntryScreen';
import { useRouter } from 'next/navigation';

export default function SynapticEntryPage() {
  const router = useRouter();

  const handleEnterMindscape = () => {
    router.push('/interactive');
  };

  return (
    <AnimatePresence>
      <motion.div
        key="synaptic-entry"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="relative min-h-screen flex items-center justify-center"
        style={{ backgroundColor: '#0D0B14' }}
      >
        <EntryScreen
          title="The Synaptic Mind"
          subtitle="Where skills become projects, and ideas become reality. An interactive exploration."
          buttonText="Enter the Mindscape"
          onEnter={handleEnterMindscape}
        />
      </motion.div>
    </AnimatePresence>
  );
}