# Extracted Exam Data

This directory contains generated text and question data derived from
`../originals/`. The original PDFs remain the source of truth.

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
under `../originals/詳解/`; the original files are not modified or OCR-merged
into text yet. Run `python src\build_explanation_index.py` before
`python src\build_question_bank.py` when the explanation PNG set changes.

Files that are not meant to be published to GitHub belong under
`../originals/`, including Notebook Gemini explanation JSON, source drafts,
notebook-derived documents, and generated images that still require layout or
content adjustment. OpenCode's full working notes remain separate from the
website data; only user-approved, publishable text is generated for the
OpenCode confirmation page. The structured answer framework remains a separate
website feature. The original PDF and reference files must not be overwritten
or moved.

## OpenCode text confirmations

The six OpenCode verification sets contain 300 question records. After approval
for publication, run `python src\build_opencode_confirmations.py` to validate
their question IDs, official answer letters, and source-page references against
`questions.js`. The source Markdown is read from
`詳解.文字.推論.來源出處確認與補充(opencode)/`; the script then generates
`opencode_text_confirmation_index.js` and
`opencode_text_confirmation_data.js`. The generated data is mirrored under
`docs\data\extracted\` for GitHub Pages. The dedicated page links records from
the matching question feedback and keeps the original OpenCode Markdown files
unchanged.

## Antigravity answer diagrams

The 115.4-1 second-subject diagrams for questions 1–50 are linked from the
matching answer feedback using the stable `PDF filename#qN` question IDs.
`antigravity_diagram_index.js` provides those links. Publishable copies are
staged under `data/extracted/antigravity-diagrams/` and mirrored in
`docs/data/extracted/antigravity-diagrams/`; the Antigravity source files under
`data/extracted/詳解.圖解(antigravity)/` remain untouched. Human final review is
still required before these trial pages are committed.
