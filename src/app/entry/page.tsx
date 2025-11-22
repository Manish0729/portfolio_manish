'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { EntryScreen } from '@/components/ui/EntryScreen';
import { useRouter } from 'next/navigation';

export default function ClassicEntryPage() {
  const router = useRouter();

  const handleBegin = () => {
    router.push('/classic');
  };

  return (
    <AnimatePresence>
      <motion.div
        key="classic-entry"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="relative min-h-screen flex items-center justify-center"
        style={{ backgroundColor: '#0D0B14' }}
      >
        <EntryScreen
          title="Manish Kumar"
          subtitle="Crafting intelligent experiences where data meets design."
          buttonText="Begin"
          onEnter={handleBegin}
        />
      </motion.div>
    </AnimatePresence>
  );
}