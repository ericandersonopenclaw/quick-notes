#!/usr/bin/env node
/**
 * quick-notes - A simple CLI for managing notes
 * Usage: notes <command> [args]
 * 
 * Commands:
 *   notes list              - List all notes
 *   notes add <title>       - Create a new note
 *   notes show <title>      - Show a note's contents
 *   notes rm <title>        - Delete a note
 */

const fs = require('fs');
const path = require('path');
const NOTES_DIR = path.join(process.env.HOME || process.env.USERPROFILE, '.quick-notes');

function ensureDir() {
  if (!fs.existsSync(NOTES_DIR)) {
    fs.mkdirSync(NOTES_DIR, { recursive: true });
  }
}

function listNotes() {
  ensureDir();
  const files = fs.readdirSync(NOTES_DIR).filter(f => f.endsWith('.md'));
  if (files.length === 0) {
    console.log('📝 No notes yet. Create one with: notes add <title>');
    return;
  }
  console.log('📝 Your notes:\n');
  files.forEach(f => console.log(`  - ${f.replace('.md', '')}`));
}

function addNote(title) {
  ensureDir();
  const safeTitle = title.replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase();
  const filepath = path.join(NOTES_DIR, `${safeTitle}.md`);
  
  if (fs.existsSync(filepath)) {
    console.log(`⚠️  Note "${title}" already exists. Use notes rm "${title}" first.`);
    return;
  }
  
  const content = `# ${title}\n\nCreated: ${new Date().toISOString()}\n\n`;
  fs.writeFileSync(filepath, content);
  console.log(`✅ Created note: ${title}`);
}

function showNote(title) {
  ensureDir();
  const safeTitle = title.replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase();
  const filepath = path.join(NOTES_DIR, `${safeTitle}.md`);
  
  if (!fs.existsSync(filepath)) {
    console.log(`❌ Note "${title}" not found.`);
    return;
  }
  
  console.log(fs.readFileSync(filepath, 'utf8'));
}

function rmNote(title) {
  ensureDir();
  const safeTitle = title.replace(/[^a-zA-Z0-9-_]/g, '-').toLowerCase();
  const filepath = path.join(NOTES_DIR, `${safeTitle}.md`);
  
  if (!fs.existsSync(filepath)) {
    console.log(`❌ Note "${title}" not found.`);
    return;
  }
  
  fs.unlinkSync(filepath);
  console.log(`🗑️  Deleted note: ${title}`);
}

const cmd = process.argv[2];
const arg = process.argv[3];

switch (cmd) {
  case 'list':
  case 'ls':
    listNotes();
    break;
  case 'add':
  case 'new':
    if (!arg) {
      console.log('Usage: notes add <title>');
      process.exit(1);
    }
    addNote(arg);
    break;
  case 'show':
  case 'cat':
    if (!arg) {
      console.log('Usage: notes show <title>');
      process.exit(1);
    }
    showNote(arg);
    break;
  case 'rm':
  case 'delete':
    if (!arg) {
      console.log('Usage: notes rm <title>');
      process.exit(1);
    }
    rmNote(arg);
    break;
  default:
    console.log(`quick-notes CLI 🦞
    
Usage: notes <command> [args]

Commands:
  list              List all notes
  add <title>       Create a new note  
  show <title>      Show a note's contents
  rm <title>        Delete a note

Examples:
  notes list
  notes add "meeting-notes"
  notes show "meeting-notes"
  notes rm "meeting-notes"
`);
}
