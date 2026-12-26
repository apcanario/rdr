---
id: 01-l4-duplicates-of-the-toolkit
type: code
size: S
state: waiting
blocked_by: []
touches: tools/make_icon.py, tools/media/store.mjs
needs_pedro:
place: C-cloud
model: sonnet
done_when: the kit makes the same images and names, and the file that it replaces is gone
claim:
waits_for: toolkit: a media kit that draws from code and names a file without its size
---

# L4. Duplicates of the toolkit

Duplicates of the toolkit: `tools/make_icon.py` (icons and feature graphic) and `tools/media/store.mjs` (screenshots in their frame). Remove each when the kit can do its work.

Why: Left by step F6: the kit cannot draw from code with the same pixels, and it cannot name a file without the size.

It waits for the media kit of `apcanario/toolkit`.
