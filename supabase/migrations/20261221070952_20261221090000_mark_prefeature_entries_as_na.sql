/*
# Mark pre-feature entries as "not applicable" for cigarettes and drinks

Rows dated before 2026-11-02 (when cigarettes/drinks columns were added) that
still hold the default 0 get -1, meaning "feature did not exist that day".
The 2026-11-01 entry, actually filled on 2026-11-02, keeps its real values.
*/

UPDATE moods
SET cigarettes = -1,
    drinks_official = -1,
    drinks_unofficial = -1
WHERE date < '2026-11-02'
  AND cigarettes = 0
  AND drinks_official = 0
  AND drinks_unofficial = 0
  AND sleep_quality = '';
