# Reference Verification (paper draft)

Checked on 2026-12-31 against Crossref, OpenAlex, official lab/repository pages, and live DOI/URL resolution.
Reference text lives only in `website/src/lib/conferencePaper.js`; this file records verification status and unresolved items.

| Ref | Status | Evidence / action |
| --- | --- | --- |
| [1] WHO, "Stroke" | Verified | WHO fact sheet page live (HTTP 200); title and date "19 December 2025" confirmed. |
| [2] Kleim & Jones | Verified | Crossref DOI `10.1044/1092-4388(2008/018)`, *J. Speech, Lang., Hear. Res.*, vol. 51, no. 1, 2008. DOI added; page range S225–S239 carried from group report (Crossref has no page field). |
| [3] Grandi et al. | Verified | Crossref DOI `10.14733/cadaps.2022.1207-1215`, *Computer-Aided Design and Applications*, vol. 19, no. 6, pp. 1207–1215, 2022. |
| [4] Saldajeno et al. | Verified | Crossref DOI `10.1109/AIM55361.2024.10637154`, IEEE/ASME AIM 2024, pp. 447–452. |
| [5] Durairajah et al. | Verified | Crossref DOI `10.1007/978-981-10-7554-4_18`, IFMBE Proc. vol. 67, pp. 107–110, 2018. |
| [6] Othman & Che Zakaria | **Unresolved** | Host `bep.uitm.edu.my` unreachable (connection timeout); no Crossref/OpenAlex record found. Authors, journal, vol. 1, no. 1, pp. 58–66, 2020 are carried from `Report/Group-05.pdf` only; verify before submission. |
| [7] "Integration of flex sensor into wrist exoskeleton…" | **Unresolved** | No author listed; points to the same unreachable `bep9.pdf` as [6]; no Crossref/OpenAlex record. Cannot confirm that [6] and [7] are distinct publications. |
| [8] Wang, Takahashi, Koike | Verified & corrected | Crossref DOI `10.1145/3384657.3384791` and official Tokyo Tech / Institute of Science Tokyo lab page: *Proc. Augmented Humans Int. Conf. (AHs '20)*, 2020, pp. 1–4. Corrected initials `Z. Wang` → `B. Wang`, added venue/pages/DOI, removed project-page URL. |
| [9] L. T. Cheon | **Unresolved** | Host `ir.unimas.my` unreachable (connection timeout); no Crossref/OpenAlex record. Author, title, UNIMAS, 2019 carried from group report only; verify document type, year, and author before submission. |
| [10] N. D. Fatma | Verified & corrected | ITS repository metadata (`repository.its.ac.id/103560`): Nungky Dian Fatma, undergraduate thesis, Institut Teknologi Sepuluh Nopember, completed 2023-08-02, 55 pp. Corrected year `2024` → `2023`, added author and page count; no DOI. |

No author, page number, volume, issue, or DOI was invented for [6], [7], or [9].
