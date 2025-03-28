import React from 'react';
import { Share2, Link, Facebook, Twitter, Copy } from 'lucide-react';
import { Button } from './Button';

interface ShareWheelProps {
  wheelId: string;
  title: string;
}

export function ShareWheel({ wheelId, title }: ShareWheelProps) {
  const [copied, setCopied] = React.useState(false);
  const shareUrl = `${window.location.origin}/wheel/${wheelId}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Error copying to clipboard:', error);
    }
  };

  const handleShare = (platform: 'facebook' | 'twitter') => {
    const text = encodeURIComponent(`Check out this wheel: ${title}`);
    const url = encodeURIComponent(shareUrl);
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${url}`
    };

    window.open(shareUrls[platform], '_blank');
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-2 flex-1 min-w-0">
          <Link className="h-5 w-5 text-gray-400 shrink-0" />
          <span className="text-sm text-gray-600 truncate">{shareUrl}</span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleCopy}
          className="ml-2 shrink-0"
        >
          <Copy className="h-4 w-4 mr-2" />
          {copied ? 'Copied!' : 'Copy'}
        </Button>
      </div>

      <div className="flex space-x-2">
        <Button
          variant="outline"
          onClick={() => handleShare('facebook')}
          className="flex-1"
        >
          <Facebook className="h-4 w-4 mr-2" />
          Facebook
        </Button>
        <Button
          variant="outline"
          onClick={() => handleShare('twitter')}
          className="flex-1"
        >
          <Twitter className="h-4 w-4 mr-2" />
          Twitter
        </Button>
      </div>
    </div>
  );
}