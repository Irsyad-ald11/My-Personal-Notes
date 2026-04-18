import React, { useState } from 'react';
import { getInitialData } from '../utils';
import NoteInput from './NoteInput';
import NotesList from './NotesList';

const App = () => {
  const [notes, setNotes] = useState(getInitialData());
  const [searchKeyword, setSearchKeyword] = useState('');

  const onAddNote = ({ title, body }) => {
    setNotes([...notes, {
      id: +new Date(),
      title,
      body,
      createdAt: new Date().toISOString(),
      archived: false,
    }]);
  };

  const onDeleteNote = (id) => setNotes(notes.filter(n => n.id !== id));
  
  const onArchiveNote = (id) => {
    setNotes(notes.map(n => n.id === id ? { ...n, archived: !n.archived } : n));
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchKeyword.toLowerCase())
  );

  const activeNotes = filteredNotes.filter(n => !n.archived);
  const archivedNotes = filteredNotes.filter(n => n.archived);

  return (
    <div className="note-app" data-testid="note-app">
      <header className="note-app__header" data-testid="note-app-header">
        <h1>Notes</h1>
        <div className="note-search" data-testid="note-search">
          <input 
            type="text" 
            placeholder="Cari catatan..." 
            data-testid="note-search-input"
            onChange={(e) => setSearchKeyword(e.target.value)}
          />
        </div>
      </header>
      <main className="note-app__body" data-testid="note-app-body">
        <NoteInput onAdd={onAddNote} />
        
        <h2>Catatan Aktif</h2>
        <NotesList 
          type="active"
          notes={activeNotes} 
          onDelete={onDeleteNote} 
          onArchive={onArchiveNote} 
          searchKeyword={searchKeyword}
        />

        <h2 data-testid="archived-notes-section">Arsip</h2>
        <NotesList 
          type="archived"
          notes={archivedNotes} 
          onDelete={onDeleteNote} 
          onArchive={onArchiveNote} 
          searchKeyword={searchKeyword}
        />
      </main>
    </div>
  );
};

export default App;