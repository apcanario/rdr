---
id: 08-pl-21-no-backup
type: code
size: S
state: done
blocked_by: []
touches: android/app/src/main/AndroidManifest.xml, store
needs_pedro:
place: C-cloud
model:
done_when: allowBackup is false in the manifest and the store notes agree
claim:
closed: 2026-12-26
---

# PL-21. No Android backup

The privacy page says that the saved progressions stay on the phone, so Android must not copy them into a backup.
