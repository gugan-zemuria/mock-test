'use client';

import { useState } from 'react';
import { Note } from '../lib/api';
import { Edit, Trash2, Calendar, Tag, Folder } from 'lucide-react';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: number) => void;
  parseContent: (note: Note) => { content: string; category: string; labels: string[] };
}

export default function NoteCard({ note, onEdit, onDelete, parseContent }: NoteCardProps) {
  const [showFullContent, setShowFullContent] = useState(false);
  const parsed = parseContent(note);
  
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateContent = (content: string, maxLength: number = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900 flex-1 mr-2">
          {note.title}
        </h3>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(note)}
            className="text-blue-600 hover:text-blue-800 p-1"
            title="Edit note"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="text-red-600 hover:text-red-800 p-1"
            title="Delete note"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mb-3">
        <p className="text-gray-700 whitespace-pre-wrap">
          {showFullContent ? parsed.content : truncateContent(parsed.content)}
        </p>
        {parsed.content.length > 150 && (
          <button
            onClick={() => setShowFullContent(!showFullContent)}
            className="text-blue-600 hover:text-blue-800 text-sm mt-1"
          >
            {showFullContent ? 'Show less' : 'Show more'}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {parsed.category && (
          <div className="flex items-center bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
            <Folder className="w-3 h-3 mr-1" />
            {parsed.category}
          </div>
        )}
        {parsed.labels.map((label, index) => (
          <div
            key={index}
            className="flex items-center bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs"
          >
            <Tag className="w-3 h-3 mr-1" />
            {label}
          </div>
        ))}
      </div>

      <div className="flex items-center text-gray-500 text-xs">
        <Calendar className="w-3 h-3 mr-1" />
        <span>Created: {formatDate(note.created_at)}</span>
        {note.updated_at !== note.created_at && (
          <span className="ml-3">Updated: {formatDate(note.updated_at)}</span>
        )}
      </div>
    </div>
  );
}