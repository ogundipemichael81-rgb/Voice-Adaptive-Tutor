/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Mic, MicOff, Check, X, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- QuestionCard Component ---
export const QuestionCard = ({ question, progress, streakCount }) => {
  return (
    <div className="w-full max-w-[360px] mx-auto bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col items-center space-y-8">
      <div className="w-full flex justify-between items-center">
        <div className="flex-1 mr-6">
          <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-emerald-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
        <div className="flex items-center space-x-1.5 text-orange-500 font-bold bg-orange-50 px-3 py-1 rounded-full">
          <Flame size={18} className={streakCount > 0 ? 'fill-orange-500' : ''} />
          <span>{streakCount}</span>
        </div>
      </div>
      
      <div className="text-center space-y-3 w-full">
        <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Solve this</h2>
        <div className="text-6xl font-black text-gray-800 tracking-tighter py-4">
          {question}
        </div>
      </div>
    </div>
  );
};

QuestionCard.propTypes = {
  question: PropTypes.string.isRequired,
  progress: PropTypes.number.isRequired,
  streakCount: PropTypes.number.isRequired,
};

// --- FeedbackOverlay Component ---
export const FeedbackOverlay = ({ isVisible, isCorrect, onClose }) => {
  const correctPhrases = ["Omo, you sabi!", "Correct guy!", "You do well!", "Odikwa very good!"];
  const wrongPhrases = ["Ah ah, try again!", "No be so, try again!", "You almost get am!"];
  
  const [phrase, setPhrase] = useState("");

  useEffect(() => {
    if (isVisible) {
      const phrases = isCorrect ? correctPhrases : wrongPhrases;
      setPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
      
      const timer = setTimeout(() => {
        onClose();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, isCorrect, onClose]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed inset-x-0 bottom-32 mx-auto w-[320px] z-50 flex justify-center pointer-events-none"
        >
          <div className={`px-6 py-4 rounded-2xl shadow-xl flex items-center space-x-4 ${isCorrect ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'}`}>
            <div className="p-2 bg-white/20 rounded-full shrink-0">
              {isCorrect ? <Check size={24} strokeWidth={3} /> : <X size={24} strokeWidth={3} />}
            </div>
            <span className="font-bold text-lg">{phrase}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

FeedbackOverlay.propTypes = {
  isVisible: PropTypes.bool.isRequired,
  isCorrect: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
};

// --- VoiceTutorScreen Component ---
export const VoiceTutorScreen = ({ isListening, onToggleListening, statusText }) => {
  return (
    <div className="w-full max-w-[360px] mx-auto flex flex-col items-center justify-center space-y-10 mt-16">
      <div className="relative flex items-center justify-center">
        {isListening && (
          <>
            <motion.div
              className="absolute w-40 h-40 bg-indigo-500/15 rounded-full pointer-events-none"
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute w-28 h-28 bg-indigo-500/25 rounded-full pointer-events-none"
              animate={{ scale: [1, 1.3, 1], opacity: [0.8, 0, 0.8] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
            />
          </>
        )}
        
        <button
          onClick={onToggleListening}
          className={`relative z-10 w-24 h-24 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 ${
            isListening 
              ? 'bg-indigo-600 hover:bg-indigo-700 scale-105 shadow-indigo-500/30' 
              : 'bg-gray-900 hover:bg-black scale-100'
          }`}
        >
          {isListening ? (
            <Mic className="text-white" size={36} />
          ) : (
            <MicOff className="text-white" size={36} />
          )}
        </button>
      </div>
      
      <div className="text-center h-8">
        <AnimatePresence mode="wait">
          <motion.p 
            key={statusText}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            className={`text-lg font-medium ${isListening ? 'text-indigo-600' : 'text-gray-400'}`}
          >
            {statusText}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
};

VoiceTutorScreen.propTypes = {
  isListening: PropTypes.bool.isRequired,
  onToggleListening: PropTypes.func.isRequired,
  statusText: PropTypes.string.isRequired,
};

// --- Main App Component (Demo) ---
export default function App() {
  const [isListening, setIsListening] = useState(false);
  const [streakCount, setStreakCount] = useState(3);
  const [progress, setProgress] = useState(40);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(true);
  
  const handleToggleListening = () => {
    setIsListening(!isListening);
  };
  
  const simulateAnswer = (correct) => {
    setIsCorrect(correct);
    setShowFeedback(true);
    if (correct) {
      setStreakCount(prev => prev + 1);
      setProgress(prev => Math.min(prev + 10, 100));
    } else {
      setStreakCount(0);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa] flex flex-col items-center py-8 px-4 font-sans sm:justify-center">
      {/* Mobile container constraint for desktop viewing */}
      <div className="w-full max-w-[360px] mx-auto relative h-[800px] max-h-[100dvh] flex flex-col">
        
        {/* Header / Demo controls */}
        <div className="w-full mb-8 flex justify-between items-center px-2">
          <h1 className="text-xl font-bold text-gray-800 tracking-tight">Math Tutor</h1>
          <div className="flex space-x-2">
            <button onClick={() => simulateAnswer(true)} className="text-xs font-medium bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-full hover:bg-emerald-200 transition-colors">Correct</button>
            <button onClick={() => simulateAnswer(false)} className="text-xs font-medium bg-red-100 text-red-700 px-3 py-1.5 rounded-full hover:bg-red-200 transition-colors">Wrong</button>
          </div>
        </div>
        
        <div className="flex-1 flex flex-col">
          <QuestionCard 
            question="12 × 4 = ?" 
            progress={progress} 
            streakCount={streakCount} 
          />
          
          <div className="mt-auto mb-12">
            <VoiceTutorScreen 
              isListening={isListening} 
              onToggleListening={handleToggleListening} 
              statusText={isListening ? "Listening..." : "Tap to speak"} 
            />
          </div>
        </div>
        
        <FeedbackOverlay 
          isVisible={showFeedback} 
          isCorrect={isCorrect} 
          onClose={() => setShowFeedback(false)} 
        />
      </div>
    </div>
  );
}
