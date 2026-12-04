# Extracted Exam Data

This directory contains generated text and question data derived from
`../originals(只能使用者移動)/`. The original PDFs remain the source of truth.

Each per-PDF JSON file stores extracted text page by page and retains the exact
source filename. `questions.js` is the structured question bank consumed by the
local study page; each question includes its source filename and page number.
`scenario_classification.json` contains the current scenario labels. It records
reviewed question IDs separately from tags, so a reviewed question with no
suitable real-world scenario remains untagged rather than being forced into a
category. These labels are an initial project classification, not an official
exam syllabus.

Regenerate the data from the project root:

```powershell
python -m pip install -r requirements.txt
python src\extract_pdfs.py
python src\build_question_bank.py
```

The builder checks question numbering, answer markers, and all four options.
It also validates scenario category IDs and their reviewed question IDs before
including the tags in `questions.js`. It reads per-PDF extraction JSON and
ignores the scenario, explanation, source-health, and agent-performance
indexes. The bank contains 500 questions across ten papers. Scenario review
currently covers the original 400 questions: 327 have scenario tags and 73 are
reviewed but unclassified; the 100 questions from 115 年第 4-4 次 remain
unreviewed. The practice filter keeps these groups distinct.

`explanations.json` indexes explanation images for the four 115.4-2 and 115.4-3
exam subjects.
The builder validates that each entry references a question in the bank and
adds the image paths to that question. These paths open the original PNG files
under `../originals(只能使用者移動)/詳解/`; the original files are not modified or OCR-merged
into text yet. Run `python src\build_explanation_index.py` before
`python src\build_question_bank.py` when the explanation PNG set changes.

Files that are not meant to be published to GitHub belong under
`../originals(只能使用者移動)/`, including source drafts and notebook-derived
documents that are not approved for publication. The originals directory is
user-managed and must not be changed by agents. OpenCode's full working notes
remain separate from the website data; only publishable text is generated for
the OpenCode confirmation page. The structured answer framework remains a
separate website feature.

## OpenCode text confirmations

The six OpenCode verification sets contain 300 question records. After approval
for publication, run `python src\build_opencode_confirmations.py` to validate
their question IDs, official answer letters, and source-page references against
`questions.js`. The source Markdown is read from
`詳解.文字.推論.來源出處確認與補充並列(opencode)/`; the script then generates
`opencode_text_confirmation_index.js` and
`opencode_text_confirmation_data.js`. The generated data is mirrored under
`docs\data\extracted\` for GitHub Pages. The dedicated page links records from
the matching question feedback and keeps the original OpenCode Markdown files
unchanged.

## Antigravity answer diagrams

The available 115.4-1 second-subject questions 1–50 and 115.4-2 second-subject
question 1 have Antigravity HTML diagrams. The local index points to the
read-only Antigravity workspace under
`詳解.圖解(antigravity)手機版/`; the Pages index points to copies under
`docs\data\extracted\antigravity-diagrams\`. Do not edit the Antigravity source.

## Gemini desktop explanation PNGs

The Gemini Notebook desktop PNGs are kept under
`詳解.圖解(gemini notebook)桌面版/`. To prepare the image files for the
website, run:

```powershell
python src\build_gemini_desktop_index.py
```

The script maps PNG filenames to question IDs from `questions.js`, copies PNG
files into `docs\data\extracted\gemini-desktop\`, and generates local and Pages
indexes. The website displays the Gemini PNG on desktop and uses an available
Antigravity HTML diagram on mobile; where no mobile diagram exists, the Gemini
PNG remains available. Only PNG files are copied; source PDFs and other files
in the Gemini folder are not published by this step. The current directory has
413 PNGs for 400 question IDs across eight exam sets (including 13 additional
or alternate images); 114.4-4 second-subject and 115.4-4 second-subject PNGs
are not present.
