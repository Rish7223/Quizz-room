import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Copy, Link, Share2 } from 'lucide-react';

interface RoomCodeDisplayProps {
  roomCode: string;
  className?: string;
}

export const RoomCodeDisplay: React.FC<RoomCodeDisplayProps> = ({ 
  roomCode,
  className 
}) => {
  const [copied, setCopied] = useState(false);
  
  // Create shareable URL
  const shareableUrl = `${window.location.origin}/join?code=${roomCode}`;
  
  const handleCopyCode = () => {
    navigator.clipboard.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join my quiz room!',
          text: `Join my quiz with code: ${roomCode}`,
          url: shareableUrl,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      handleCopyLink();
    }
  };
  
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-center">Room Code</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center space-y-4">
          <div className="bg-purple-100 text-purple-800 rounded-md px-4 py-3 w-full text-center">
            <div className="text-2xl tracking-wider font-bold">
              {roomCode.split('').join(' ')}
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-2 w-full">
            <Button 
              onClick={handleCopyCode} 
              variant="outline"
              leftIcon={<Copy size={16} />}
              fullWidth
            >
              Copy Code
            </Button>
            <Button 
              onClick={handleCopyLink} 
              variant="outline"
              leftIcon={<Link size={16} />}
              fullWidth
            >
              Copy Link
            </Button>
          </div>
          
          {navigator.share && (
            <Button 
              onClick={handleShare} 
              variant="secondary"
              leftIcon={<Share2 size={16} />}
              fullWidth
            >
              Share
            </Button>
          )}
          
          {copied && (
            <div className="text-sm text-green-600 animate-fade-in-out">
              Copied to clipboard!
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};