# Design audit (27 December 2026)

Made with the impeccable skill: its detector, plus a browser check of contrast, names, sizes and widths.

| Part | Before | After | What was found |
| --- | --- | --- | --- |
| Accessibility | 2/4 | 3/4 | Every page had the same title, no way to skip to the lesson, search results silent for screen readers |
| Speed | 2/4 | 3/4 | One 893 KB file that had to be fetched again after every change |
| Colours as tokens | 2/4 | 3/4 | About 40 colours typed in by hand |
| Small screens | 2/4 | 4/4 | No search on phones, text sizes ignored the browser's own setting |
| Built with care | 3/4 | 4/4 | A side stripe in the course list, bouncing switches, lines of 97 characters |
| **Total** | **11/20** | **17/20** | |

Fixed: everything in the table, plus grey crumbs with low contrast, a one-letter shortcut (R), an arrow that never stopped moving, a pause button for the home picture, and lessons on the home page grouped by stage.

Left as it is:
- There is no dark mode. That was a choice.
- The lesson texts are one 157 KB download (compressed). Loading them one by one would save more.
- The signs + − ↑ ↓ in "What changed" are letters, not drawn icons.
- Not tried with a real screen reader or a real phone.
