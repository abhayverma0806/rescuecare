import React, { useRef } from 'react';
import { Sparkles, MapPin } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { mockRecommendations } from '../../mockData';

export function RecommendedTasks() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex items-center space-x-2 mb-4 px-2">
        <Sparkles className="text-yellow-400" size={20} />
        <h3 className="text-xl font-bold text-slate-900 dark:text-white/90">AI Recommended For You</h3>
      </div>
      
      <div 
        ref={scrollRef}
        className="flex-1 flex overflow-x-auto space-x-4 pb-4 px-2 scrollbar-hide snap-x items-center"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {mockRecommendations.map((rec) => (
          <Card key={rec.id} className="min-w-[300px] snap-center flex-shrink-0 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
              <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                rec.match > 90 ? 'bg-green-500/20 text-green-400' :
                rec.match > 80 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-blue-500/20 text-blue-400'
              }`}>
                {rec.match}% Match
              </span>
            </div>
            
            <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-2 pr-20">{rec.title}</h4>
            
            <div className="flex items-center space-x-2 text-slate-500 dark:text-white/60 text-sm mb-6">
              <MapPin size={16} />
              <span>{rec.distance} away</span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className={`px-2 py-1 rounded text-xs uppercase tracking-wider font-semibold border ${
                rec.urgency === 'critical' ? 'border-red-500/50 text-red-400 bg-red-500/10' :
                rec.urgency === 'high' ? 'border-orange-500/50 text-orange-400 bg-orange-500/10' :
                'border-blue-500/50 text-blue-400 bg-blue-500/10'
              }`}>
                {rec.urgency}
              </span>
              <Button variant="primary" className="py-2 px-4 text-sm">Accept</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
