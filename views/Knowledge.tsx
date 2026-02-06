import React from 'react';
import { Card, Button } from '../components/ui';
import { KNOWLEDGE_BASE } from '../constants';
import { BookOpen, Video, FileText, Download, PlayCircle } from 'lucide-react';

export const Knowledge: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Knowledge & Learn</h1>
        <p className="text-gray-500">Training materials, product guides, and compliance documents.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {KNOWLEDGE_BASE.map((item) => (
          <Card key={item.id} className="flex flex-col h-full hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg ${
                item.type === 'Video' ? 'bg-red-100 text-red-600' :
                item.type === 'PDF' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'
              }`}>
                {item.type === 'Video' ? <Video className="w-6 h-6" /> : 
                 item.type === 'PDF' ? <FileText className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
              </div>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                {item.category}
              </span>
            </div>
            
            <div className="flex-1">
              <h3 className="text-lg font-medium text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-500">
                {item.type === 'Video' ? `Duration: ${item.duration}` : 
                 item.type === 'Article' ? `Read time: ${item.duration}` : 'Downloadable Document'}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <Button variant="outline" size="sm" className="w-full">
                {item.type === 'Video' ? (
                  <>
                    <PlayCircle className="w-4 h-4 mr-2" /> Watch Video
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" /> Download / Read
                  </>
                )}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};