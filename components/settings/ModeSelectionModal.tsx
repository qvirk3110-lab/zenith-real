
import React from 'react';
import Modal from '../core/Modal';

interface ModeSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (mode: 'Clock' | 'Duration') => void;
}

const ModeCard: React.FC<{title: string, description: string, onClick: () => void}> = ({ title, description, onClick}) => (
    <div onClick={onClick} className="border border-gray-600 rounded-lg p-6 hover:bg-gray-700 hover:border-indigo-500 cursor-pointer transition-all duration-300">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-gray-400 text-sm">{description}</p>
    </div>
);


const ModeSelectionModal: React.FC<ModeSelectionModalProps> = ({ isOpen, onClose, onSelect }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Choose Your Scheduling Mode">
      <div className="space-y-6">
        <p className="text-gray-300">Select how you'd like to plan your day. You can change this later in settings.</p>
        <div className="space-y-4">
            <ModeCard 
                title="Clock Time Mode"
                description="Manually schedule tasks at specific start and end times. Perfect for detailed, minute-by-minute planning."
                onClick={() => onSelect('Clock')}
            />
            <ModeCard 
                title="Duration Mode"
                description="Define tasks by how long they take. The app will automatically find the best time slots for them."
                onClick={() => onSelect('Duration')}
            />
        </div>
      </div>
    </Modal>
  );
};

export default ModeSelectionModal;
