import React from 'react';
import { Participant } from '../types';
import { cn } from '../lib/utils';
import { Users } from 'lucide-react';

interface ParticipantsListProps {
  participants: Participant[];
  className?: string;
  compact?: boolean;
}

export const ParticipantsList: React.FC<ParticipantsListProps> = ({
  participants,
  className,
  compact = false,
}) => {
  return (
    <div className={cn('bg-white rounded-lg shadow-md overflow-hidden', className)}>
      <div className="p-4 bg-purple-600 text-white flex items-center justify-between">
        <h2 className="font-bold">
          {compact ? 'Players' : 'Participants'}
        </h2>
        <div className="flex items-center">
          <Users size={16} className="mr-1" />
          <span>{participants.length}</span>
        </div>
      </div>
      
      {participants.length > 0 ? (
        <div className={cn(
          'overflow-y-auto',
          compact ? 'max-h-60' : 'max-h-96'
        )}>
          {compact ? (
            <div className="p-3 flex flex-wrap gap-2">
              {participants.map((participant) => (
                <div 
                  key={participant.id} 
                  className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full"
                >
                  {participant.name}
                </div>
              ))}
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {participants.map((participant) => (
                <li 
                  key={participant.id}
                  className="px-4 py-3 flex items-center justify-between hover:bg-gray-50"
                >
                  <span className="text-sm">{participant.name}</span>
                  {participant.score > 0 && (
                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                      {participant.score} pts
                    </span>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div className="p-6 text-center text-gray-500">
          No participants have joined yet
        </div>
      )}
    </div>
  );
};