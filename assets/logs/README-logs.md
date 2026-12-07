# Dark Star Imaging Logs: data package

Prepared 2026-12-07 from Giff's Dark Star `.odt` logs (WGSASTRO, `Imaging Logs\DarkStar Logs`), after Open-Meteo weather fills.

* `logs.json`: one object per log (header, equipment, target info, conditions, session rows, total integration, capture settings, EAF focus, journal) plus `site_entries` (the matching entry in app.js `RAW_I`) and `integration_check`.
* `pdf/<log_id>.pdf`: the log rendered with LibreOffice. The internal "Additional notes from original log" section is removed from these copies, and a local chart path is blanked. The original `.odt` files are untouched. Their SHA-256 values are in `logs.json` (`source_odt_sha256`).

## Display flags

* `conditions_source`: a public credit when some fields came from Open-Meteo historical weather (ERA5) for Becky's Creek. It is `null` for the Soul log, which already had observed/Astrospheric values and was not weather-filled. Show this credit with the conditions block. `forecast_source` in the conditions table is still the log field (usually "Not recorded") and should not replace this credit.
* `site_session_differs`: `true` for both Horsehead logs (the site image is the Jan 2025 session) and for PacMan (the site image is the 2024 session). The UI should not treat these logs as the record of the current gallery frame without a new image or a new catalog entry.
* `public_notes`: `false` on every log. Hide the session-row `notes` column in the public UI. The notes are still in `logs.json` and in the PDF for review.

## Log to site entry

| Log | app.js entry (id, index, title) | Match |
|---|---|---|
| 2026-01-07_TheSevenSisters | pleiades, 26, The Pleiades (the Sisters) | filename 010726_TheSeven_Sisters.odt |
| 2026-01-20_TheTadpoles (combined) | tadpoles, 24, The Tadpoles | filenames 011226_TheTadpoles.odt; 012026_TheTadpoles_Night2.odt |
| 2026-02-13_TheHorsehead | horsehead, 54, The Horsehead Nebula | target only; no filename match; `site_session_differs` |
| 2026-02-16_TheHorsehead_Night2 | horsehead, 54, The Horsehead Nebula | target only; no filename match; `site_session_differs` |
| 2026-03-19_TheCrocsEye | m94, 33, The Croc's Eye (M94) | filename 031926_TheCrocsEye.odt |
| 2026-05-17_M101Pinwheel | m101, 57, The Pinwheel Galaxy | target only; entry has no log filename |
| 2026-05-18_TheWhale | whale-crowbar, 32, The Whale & the Crowbar | filename 051826_TheWhale.odt |
| 2026-10-13_ThePacMan | pacman, 37, The Pacman Nebula | via the `RAW_E` list (100726_PacMan_twonights.odt); the entry itself cites a 2024 log; `site_session_differs` |
| 2026-10-29_TheHeart | heart, 1, The Heart Nebula | filename 102926_TheHeart.odt |
| 2026-11-08_Andromeda_Bodes | m31, 2, The Andromeda Galaxy | filename 110826_Anromeda_Bodes.odt |
| 2026-11-09_Andromeda_Owl | m31, 2 and m97, 3 | filename 110926_Anromeda_Owl.odt |
| 2026-11-16_Saturn | saturn, 49, Saturn | target only; entry has no log |
| 2026-11-18_TheSoul | soul, 0, The Soul Nebula | filename 111826_TheSoul.odt |

The mapping is unchanged from the first package. Integration mismatches are the same (Horsehead 2025 vs 2026, PacMan 2024 vs 2026, Soul planned 9.5 h vs 17 h caption).

## Notes for display

* `conditions.scope` is set only where the log labels it (PacMan: "Night 1, 10/07/2026"). The PacMan conditions block is Night 1. Night 2 weather is only in the hidden session-row notes.
* Values such as "Not recorded" are literal log text; the UI may hide them.
* The Seven Sisters, Andromeda Bodes, Andromeda Owl, Saturn and Soul logs have non-numeric totals (`total_integration_hours` is null).
