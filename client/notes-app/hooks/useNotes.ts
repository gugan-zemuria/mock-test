import { useState } from 'react';
import { Note, notesAPI } from '../lib/api';
import { showToast } from '../lib/toast';

export const useNotes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false); // Start with false, only set to true when actually loading
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedLabels, setSelectedLabels] = useState<string[]>([]);

  // Load notes
  const loadNotes = async () => {
    try {
      setLoading(true);
      const response = await notesAPI.getNotes();
      setNotes(response.posts || []);
    } catch (error) {
      showToast.error('Failed to load notes');
      console.error('Load notes error:', error);
    } finally {
      setLoading(false);
    }
  };



  // Create note
  const createNote = async (title: string, content: string, category?: string, labels?: string[]) => {
    try {
      const noteContent = JSON.stringify({
        content,
        category: category || '',
        labels: labels || []
      });
      
      const response = await notesAPI.createNote(title, noteContent);
      const newNote = {
        ...response.post,
        category: category || '',
        labels: labels || []
      };
      
      setNotes(prev => [newNote, ...prev]);
      showToast.success('Note created successfully');
      return newNote;
    } catch (error) {
      showToast.error('Failed to create note');
      throw error;
    }
  };

  // Update note
  const updateNote = async (id: number, title: string, content: string, category?: string, labels?: string[]) => {
    try {
      const noteContent = JSON.stringify({
        content,
        category: category || '',
        labels: labels || []
      });
      
      const response = await notesAPI.updateNote(id, title, noteContent);
      const updatedNote = {
        ...response.post,
        category: category || '',
        labels: labels || []
      };
      
      setNotes(prev => prev.map(note => note.id === id ? updatedNote : note));
      showToast.success('Note updated successfully');
      return updatedNote;
    } catch (error) {
      showToast.error('Failed to update note');
      throw error;
    }
  };

  // Delete note
  const deleteNote = async (id: number) => {
    try {
      await notesAPI.deleteNote(id);
      setNotes(prev => prev.filter(note => note.id !== id));
      showToast.success('Note deleted successfully');
    } catch (error) {
      showToast.error('Failed to delete note');
      throw error;
    }
  };

  // Parse note content to extract metadata
  const parseNoteContent = (note: Note) => {
    try {
      const parsed = JSON.parse(note.content);
      return {
        content: parsed.content || note.content,
        category: parsed.category || '',
        labels: parsed.labels || []
      };
    } catch {
      return {
        content: note.content,
        category: '',
        labels: []
      };
    }
  };

  // Filter notes based on search and filters
  const filteredNotes = notes.filter(note => {
    const parsed = parseNoteContent(note);
    
    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      const matchesTitle = note.title.toLowerCase().includes(searchLower);
      const matchesContent = parsed.content.toLowerCase().includes(searchLower);
      const matchesLabels = parsed.labels.some((label: string) => 
        label.toLowerCase().includes(searchLower)
      );
      
      if (!matchesTitle && !matchesContent && !matchesLabels) {
        return false;
      }
    }

    // Category filter
    if (selectedCategory && parsed.category !== selectedCategory) {
      return false;
    }

    // Labels filter
    if (selectedLabels.length > 0) {
      const hasSelectedLabel = selectedLabels.some((label: string) => 
        parsed.labels.includes(label)
      );
      if (!hasSelectedLabel) {
        return false;
      }
    }

    return true;
  });

  // Get all unique categories
  const categories = Array.from(new Set(
    notes.map(note => parseNoteContent(note).category).filter(Boolean)
  ));

  // Get all unique labels
  const allLabels = Array.from(new Set(
    notes.flatMap(note => parseNoteContent(note).labels)
  ));

  return {
    notes: filteredNotes,
    allNotes: notes,
    loading,
    searchTerm,
    setSearchTerm,
    selectedCategory,
    setSelectedCategory,
    selectedLabels,
    setSelectedLabels,
    categories,
    allLabels,
    createNote,
    updateNote,
    deleteNote,
    parseNoteContent,
    refreshNotes: loadNotes,
  };
};