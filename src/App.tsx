/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { motion, AnimatePresence } from 'motion/react';

// --- Styles ---
const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{ __html: `
    .bg-pattern {
        background-color: #192210;
        background-image: radial-gradient(#2d3d1f 2px, transparent 2px), radial-gradient(#2d3d1f 2px, transparent 2px);
        background-size: 32px 32px;
        background-position: 0 0, 16px 16px;
    }
    
    .mic-pulse {
        box-shadow: 0 0 0 0 rgba(140, 244, 37, 0.7);
        animation: pulse-green 2s infinite;
    }
    
    @keyframes pulse-green {
        0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(140, 244, 37, 0.7);
        }
        
        70% {
            transform: scale(1);
            box-shadow: 0 0 0 20px rgba(140, 244, 37, 0);
        }
        
        100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(140, 244, 37, 0);
        }
    }
  `}} />
);

// --- QuestionCard Component ---
export const QuestionCard = ({ question, progress, streakCount }) => {
  return (
    <div className="w-full">
      {/* Progress Section */}
      <div className="px-6 py-2 z-10 mb-4">
        <div className="flex justify-between items-end mb-2">
          <p className="text-slate-200 text-sm font-medium">Mathematics</p>
          <div className="flex items-center gap-2 bg-[#232f18]/80 backdrop-blur-sm rounded-full px-3 py-1 border border-[#303928]">
            <span className="material-symbols-outlined text-orange-500" style={{ fontSize: '16px' }}>local_fire_department</span>
            <p className="text-white text-xs font-bold leading-normal">{streakCount} streak</p>
          </div>
        </div>
        <div className="h-3 w-full bg-[#303928] rounded-full overflow-hidden border border-[#303928]">
          <motion.div 
            className="h-full bg-gradient-to-r from-[#8cf425] to-green-400 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="w-full bg-[#232f18] border border-[#303928] rounded-xl p-8 mb-8 text-center shadow-lg relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#8cf425] to-transparent opacity-50"></div>
        <h1 className="text-4xl font-bold text-white mb-2">{question}</h1>
        <p className="text-slate-400 text-sm">Tap the microphone and say the answer aloud!</p>
        
        {/* Decorative elements for the card */}
        <div className="absolute -bottom-4 -right-4 text-[#303928] opacity-20 transform rotate-12">
          <span className="material-symbols-outlined" style={{ fontSize: '120px', fontVariationSettings: "'FILL' 1" }}>calculate</span>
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

// --- VoiceTutorScreen Component ---
export const VoiceTutorScreen = ({ isListening, onToggleListening, statusText }) => {
  return (
    <div className="flex flex-col items-center justify-center w-full z-10">
      <div className="relative flex items-center justify-center mb-8">
        {/* Outer Rings for visual effect */}
        <div className="absolute inset-0 bg-[#8cf425]/10 rounded-full scale-150 blur-xl"></div>
        
        <button 
          onClick={onToggleListening}
          className={`relative group flex items-center justify-center w-40 h-40 rounded-full bg-gradient-to-b from-[#f4d725] to-[#a89418] shadow-[0_10px_40px_-10px_rgba(244,215,37,0.5)] border-4 border-[#8cf425] ${isListening ? 'mic-pulse' : ''} active:scale-95 transition-transform duration-200`}
        >
          <span className="material-symbols-outlined text-[#192210]" style={{ fontSize: '64px', fontVariationSettings: "'FILL' 1" }}>mic</span>
          {/* Shine reflection */}
          <div className="absolute top-4 right-8 w-8 h-4 bg-white opacity-30 rounded-full transform rotate-[30deg]"></div>
        </button>
      </div>
      
      <p className={`text-slate-400 text-sm font-medium ${isListening ? 'animate-pulse' : ''}`}>
        {statusText}
      </p>
    </div>
  );
};

VoiceTutorScreen.propTypes = {
  isListening: PropTypes.bool.isRequired,
  onToggleListening: PropTypes.func.isRequired,
  statusText: PropTypes.string.isRequired,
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
          className="fixed inset-x-0 bottom-40 mx-auto w-[320px] z-50 flex justify-center pointer-events-none"
        >
          <div className={`px-6 py-4 rounded-2xl shadow-xl flex items-center space-x-4 ${isCorrect ? 'bg-[#8cf425] text-[#192210]' : 'bg-red-500 text-white'}`}>
            <div className="p-2 bg-black/10 rounded-full shrink-0 flex items-center justify-center">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                {isCorrect ? 'check_circle' : 'cancel'}
              </span>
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

// --- Main App Component (Demo) ---
export default function App() {
  const [isListening, setIsListening] = useState(false);
  const [streakCount, setStreakCount] = useState(3);
  const [progress, setProgress] = useState(30);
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
    <div className="min-h-screen bg-[#192210] flex flex-col items-center font-['Lexend',sans-serif] sm:justify-center text-slate-100">
      <GlobalStyles />
      
      {/* Mobile container constraint for desktop viewing */}
      <div className="w-full max-w-[448px] mx-auto relative h-[100dvh] sm:h-[850px] sm:max-h-[100dvh] flex flex-col bg-pattern overflow-hidden sm:rounded-[3rem] sm:border-8 sm:border-[#232f18] shadow-2xl">
        
        {/* Header Section */}
        <header className="flex items-center justify-between p-4 pt-6 z-10">
          <div className="flex items-center gap-3">
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#8cf425] to-[#f4d725] rounded-full blur opacity-50 group-hover:opacity-100 transition duration-200"></div>
              <div className="relative bg-center bg-no-repeat bg-cover rounded-full h-12 w-12 border-2 border-[#192210]" 
                   style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCqCn42H5XAZT6zHG1CamyE1OSXndui19owLDalEaNxdh0_pQ3VHOQl2ZdF4PsoHQAD9Ct0JuU0dfX8wiXNfPyn1fWk5o7g24eKRFlT6kaAflSWWus9CsKs_OGAFExv6Qoi_0GaJPTnh11Qx8DbdJzMaCQVelXwTkjQ5JQD6Ltwbn6xMM5ucl6JZRGirM9WY4KBVyV3av6rvKER-JlaIYPfW5UuZxVqRK4uvZ-DyL34BPH_wfaQbWvkmIfRhlh7Vlt6FjbMazPaAWM")' }}>
              </div>
            </div>
            <div>
              <h2 className="text-white text-lg font-bold leading-tight">Hi, Ada!</h2>
              <p className="text-slate-400 text-xs">Level 4 Scholar</p>
            </div>
          </div>
          
          {/* Demo Controls */}
          <div className="flex space-x-2 z-50">
            <button onClick={() => simulateAnswer(true)} className="text-xs font-bold bg-[#8cf425]/20 text-[#8cf425] px-3 py-1.5 rounded-full hover:bg-[#8cf425]/30 transition-colors">Correct</button>
            <button onClick={() => simulateAnswer(false)} className="text-xs font-bold bg-red-500/20 text-red-400 px-3 py-1.5 rounded-full hover:bg-red-500/30 transition-colors">Wrong</button>
          </div>
        </header>

        {/* Main Interaction Area */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 relative w-full z-10">
          <QuestionCard 
            question="What is 5 + 3?" 
            progress={progress} 
            streakCount={streakCount} 
          />
          
          <VoiceTutorScreen 
            isListening={isListening} 
            onToggleListening={handleToggleListening} 
            statusText={isListening ? "Listening..." : "Tap to speak"} 
          />
        </main>

        {/* Bottom Navigation */}
        <nav className="bg-[#232f18] border-t border-[#303928] px-6 pb-6 pt-3 z-20">
          <div className="flex items-center justify-between">
            <a className="flex flex-col items-center gap-1 group" href="#">
              <div className="p-2 rounded-full bg-[#8cf425]/10 text-[#8cf425] group-hover:bg-[#8cf425] group-hover:text-[#192210] transition-colors">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
              </div>
              <span className="text-xs font-medium text-white">Learn</span>
            </a>
            <a className="flex flex-col items-center gap-1 group" href="#">
              <div className="p-2 rounded-full text-slate-400 group-hover:bg-[#303928] group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">emoji_events</span>
              </div>
              <span className="text-xs font-medium text-slate-400 group-hover:text-white transition-colors">Rewards</span>
            </a>
            <a className="flex flex-col items-center gap-1 group" href="#">
              <div className="p-2 rounded-full text-slate-400 group-hover:bg-[#303928] group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">account_circle</span>
              </div>
              <span className="text-xs font-medium text-slate-400 group-hover:text-white transition-colors">Profile</span>
            </a>
          </div>
        </nav>

        {/* Decorative Background Shapes */}
        <div className="absolute top-20 left-4 w-12 h-12 border-4 border-[#8cf425]/20 rounded-full opacity-50 z-0"></div>
        <div className="absolute top-1/3 right-4 w-8 h-8 bg-[#f4d725]/10 rotate-45 rounded-lg z-0"></div>
        <div className="absolute bottom-32 left-8 w-16 h-16 border-4 border-white/5 rounded-full z-0"></div>

        <FeedbackOverlay 
          isVisible={showFeedback} 
          isCorrect={isCorrect} 
          onClose={() => setShowFeedback(false)} 
        />
      </div>
    </div>
  );
}
