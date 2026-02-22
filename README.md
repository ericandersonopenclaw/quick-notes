# quick-notes 🦞

A simple CLI for managing markdown notes. Fast, minimal, local-first.

## Install

```bash
git clone https://github.com/ericandersonopenclaw/quick-notes.git
cd quick-notes
npm install -g
```

## Usage

```bash
notes list              # List all notes
notes add <title>       # Create a new note
notes show <title>     # Show a note's contents  
notes rm <title>       # Delete a note
```

## Examples

```bash
# Create a note
notes add "meeting-notes"

# List notes
notes list

# Show a note
notes show "meeting-notes"

# Delete a note
notes rm "meeting-notes"
```

## Where Notes Are Stored

Notes are stored in `~/.quick-notes/` as markdown files.

## License

MIT
