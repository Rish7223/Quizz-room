import React from 'react';
import { Participant } from '../types';

interface LeaderboardTableProps {
  participants: Participant[];
  title?: string;
  showTotalQuestions?: boolean;
  totalQuestions?: number;
}

export const LeaderboardTable: React.FC<LeaderboardTableProps> = ({
  participants,
  title = "Leaderboard",
  showTotalQuestions = false,
  totalQuestions = 0,
}) => {
  // Sort participants by score in descending order
  const sortedParticipants = [...participants].sort((a, b) => b.score - a.score);
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-4 bg-purple-600 text-white">
        <h2 className="text-xl font-bold">{title}</h2>
        {showTotalQuestions && (
          <p className="text-sm opacity-80">
            Based on {totalQuestions} question{totalQuestions !== 1 ? 's' : ''}
          </p>
        )}
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rank
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Player
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Score
              </th>
              {showTotalQuestions && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Correct
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedParticipants.map((participant, index) => {
              // Calculate correct answers count if showing questions
              const correctAnswers = showTotalQuestions 
                ? participant.answers.filter(a => 
                    a.score > 0
                  ).length 
                : 0;
                
              return (
                <tr 
                  key={participant.id}
                  className={
                    index === 0 
                      ? 'bg-yellow-50' 
                      : index === 1 
                      ? 'bg-gray-50' 
                      : index === 2 
                      ? 'bg-orange-50' 
                      : ''
                  }
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {index + 1}
                    {index < 3 && (
                      <span className="ml-1">
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {participant.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-purple-600">
                    {participant.score}
                  </td>
                  {showTotalQuestions && (
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {correctAnswers} / {totalQuestions}
                    </td>
                  )}
                </tr>
              );
            })}
            
            {participants.length === 0 && (
              <tr>
                <td colSpan={showTotalQuestions ? 4 : 3} className="px-6 py-4 text-center text-sm text-gray-500">
                  No participants yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};