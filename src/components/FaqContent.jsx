import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

export default function FaqContent({ faq }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="w-full border-b border-gray-200 py-4 cursor-pointer "
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="flex items-start justify-between">
        {/* Left side icon */}
        <button
          aria-label="toggle faq"
          className={`${isOpen?'rotate-45' :'rotate-0'} mr-3 mt-1 text-gray-500 hover:text-gray-800 transition`} 
        >
        <Plus size={18} /> 
        </button>

        {/* Question */}
        <h3 className="text-lg font-medium text-gray-800 flex-1">
          {faq.question}
        </h3>
      </div>

      {/* Animated Answer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
          >
            <p className="mt-3 text-gray-600 leading-relaxed pl-7">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
