# BMA-Ready web pitch review results

[ภาษาไทย](UI-AUDIT.th.md)

Review of the competition-preparation version dated 29 November 2026, all 9 pages. The deck is ready for rehearsal on the team machine. This assessment covers the deck itself. The AI demo must be judged from a real run of the app.

| Areas reviewed | UIAudit score | Evidence |
| --- | --- | --- |
| Accessibility | 3/4 | PageDown from the cover goes to page 2, and Tab from the logo on desktop stays on the cover. After turning on reduced-motion mode, pages 1–3 show still images matching the scenes. |
| Performance | 3/4 | When page 3 is opened in reduced-motion mode, the browser shows the office scene without loading Three.js. Normal 3D mode still uses a library of about 670 KB, and the three TTF font files total about 1.22 MB. |
| Responsive layout | 3/4 | All 9 pages were checked in Chrome at 1280×720, 390×844, 320×568 and 932×430. Page 3 was rechecked at 844×390 after fixing the image overlapping the text. The scroll buttons and download links on mobile have a tap target of at least 44×44 CSS px. |
| Colour and typography | 3/4 | The alpha channels of both logo sets were checked, and page 8 was viewed on the yellow background. Chrome reported Kanit SemiBold for Thai headings and Inter for numerals. Some colours are still set directly on elements. |
| Consistency between the web version and the submitted deliverables | 4/4 | All 9 page images in the PDF converted from the PPTX were checked. Editable text in the PPTX was checked on page 3, as were both guide links on page 4 of the PDF. The exported files have no link on page 5 that loops back to the reader's machine. |

**Total 16/20** is the technical assessment score for the deck. The competition score depends on the actual performance and presentation.

## Fixes made from the review

- Pages 1–3 use the café, the document set, and the shop owner holding documents at the district counter, respectively. Scrolling back works. WebGL loss was tested on page 3, and the office image still displays.
- Increased the size of the AI explanation on page 6, fixed the desktop focus order for links outside the current slide, and enlarged the tap targets for the arrow buttons and download links.
- The automated checker flagged the Inter font, duplicate ruler lines, and the bottom margin of the last row on page 6. On review, Inter is the font the team specified, the tick lines convey spacing, and that row has vertical padding from the list's CSS rule.

## Items that still affect going on stage

| No. | Finding | Basis for decision |
| --- | --- | --- |
| P0 for the demo | The app opened from page 5 responds to the health check, but POST /api/assess returned 405 in this check. | We must see the actual request with missing area, followed by a change from 180 to 220 m², and get results tied to two different guides. |
| P2 for presentation | Some caption text in the exported file is about 10–11 pt. Actual reading distance in the Amber room has not been measured. | Check from the back row, prioritising the AI explanation and the pilot offer status. |
| P2 for handover | The PPTX references the Kanit and Inter fonts without embedded font files. Other machines may lay out Thai text differently. | Use the PDF when the original page layout must be preserved, or install the fonts on the machine that will open the PPTX. |

Testing used Chrome on the team's machine and LibreOffice for file conversion. There are no results yet from a full 7-minute spoken rehearsal with the demo, or from opening the PPTX in Microsoft PowerPoint on another machine.
