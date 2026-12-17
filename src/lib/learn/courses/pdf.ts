import { pdfAdvanced, pdfIntermediate } from "@/lib/learn/courses/pdf-pro";
import { l, type LearnCourse } from "@/lib/learn/types";

export const pdfCourse: LearnCourse = {
  slug: "pdf-digital-document-management",
  app: "pdf",
  title: l("PDF na Usimamizi wa Nyaraka za Kidijitali", "PDF & Digital Document Management"),
  tagline: l(
    "Tengeneza, panga, unganisha, saini na linda PDF. Fanya mazoezi kwenye zana ya PDF ndani ya tovuti.",
    "Create, organise, merge, sign and protect PDFs. Practise on a PDF tool right inside the website.",
  ),
  chapters: [
    {
      title: l("Kuielewa PDF", "Understanding PDF"),
      level: "beginner",
      lessons: [
        {
          id: "pdf-what",
          title: l("PDF ni nini na kwa nini tunaitumia", "What a PDF is and why we use it"),
          minutes: 6,
          intro: l(
            "PDF (Portable Document Format) ni muundo wa hati unaoonekana sawa kila mahali: simu, kompyuta, au ukichapisha.",
            "PDF (Portable Document Format) is a document format that looks the same everywhere: on a phone, a computer, or printed.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("", ""), l("Word (.docx)", "Word (.docx)"), l("PDF (.pdf)", "PDF (.pdf)")],
              rows: [
                [
                  l("Lengo", "Purpose"),
                  l("Kuandika na kuhariri", "Writing and editing"),
                  l("Kusoma, kutuma, kuchapisha", "Reading, sending, printing"),
                ],
                [
                  l("Mpangilio", "Layout"),
                  l("Unaweza kubadilika kwenye kompyuta nyingine", "May shift on another computer"),
                  l("Unabaki sawa", "Stays fixed"),
                ],
                [
                  l("Kuhariri", "Editing"),
                  l("Rahisi", "Easy"),
                  l("Inahitaji zana maalum", "Needs special tools"),
                ],
                [
                  l("Mfano", "Examples"),
                  l("Rasimu ya ripoti", "Draft report"),
                  l("CV, ankara, cheti, fomu", "CV, invoice, certificate, form"),
                ],
              ],
            },
            { k: "h", t: l("Programu za kusoma na kuhariri PDF", "Apps to read and edit PDFs") },
            {
              k: "list",
              items: [
                l(
                  "Browser (Chrome, Edge): kusoma na kuchapisha bila kufunga chochote.",
                  "A browser (Chrome, Edge): read and print without installing anything.",
                ),
                l(
                  "Adobe Acrobat Reader (bure): kusoma, kuandika maoni, kujaza fomu na kusaini.",
                  "Adobe Acrobat Reader (free): read, comment, fill forms and sign.",
                ),
                l(
                  "Acrobat Pro, Foxit, PDF24, iLovePDF: kuhariri, kuunganisha, kubana.",
                  "Acrobat Pro, Foxit, PDF24, iLovePDF: edit, merge, compress.",
                ),
              ],
            },
            {
              k: "warn",
              t: l(
                "Tovuti za bure za PDF zinapakia faili lako kwenye seva yao. Usipakie mikataba, vitambulisho au taarifa za siri kwenye tovuti usiyoiamini.",
                "Free PDF websites upload your file to their servers. Don't upload contracts, IDs or confidential information to a site you don't trust.",
              ),
            },
          ],
          quiz: [
            {
              q: l("Faida kuu ya PDF ni ipi?", "What is the main advantage of PDF?"),
              options: [
                l("Ni rahisi kuhariri", "Easy to edit"),
                l("Mpangilio unabaki sawa kila kifaa", "Layout stays the same on every device"),
                l("Haina ukubwa", "It has no file size"),
                l("Inafanya kazi kwenye Excel tu", "Works only in Excel"),
              ],
              answer: 1,
              why: l(
                "Ndiyo maana CV na ankara hutumwa kama PDF.",
                "That's why CVs and invoices are sent as PDFs.",
              ),
            },
            {
              q: l(
                "Programu ya bure ya kusaini na kujaza fomu za PDF ni?",
                "A free app to sign and fill PDF forms is?",
              ),
              options: [
                l("Adobe Acrobat Reader", "Adobe Acrobat Reader"),
                l("Notepad", "Notepad"),
                l("Paint", "Paint"),
                l("Calculator", "Calculator"),
              ],
              answer: 0,
              why: l("Reader ina Fill & Sign bila malipo.", "Reader has Fill & Sign for free."),
            },
            {
              q: l(
                "Unapaswa kuwa makini na nini ukitumia tovuti za bure za PDF?",
                "What should you be careful about with free PDF websites?",
              ),
              options: [
                l("Rangi za tovuti", "The site's colours"),
                l(
                  "Faili lako linapakiwa kwenye seva ya mtu mwingine",
                  "Your file is uploaded to someone else's server",
                ),
                l("Zinafanya kazi polepole", "They are slow"),
                l("Hazifanyi kazi kwenye simu", "They don't work on phones"),
              ],
              answer: 1,
              why: l(
                "Nyaraka za siri zibaki kwenye kompyuta yako.",
                "Confidential documents should stay on your computer.",
              ),
            },
          ],
        },
        {
          id: "pdf-create",
          title: l("Kutengeneza PDF", "Creating PDFs"),
          minutes: 7,
          intro: l(
            "Huhitaji programu ya kulipia kutengeneza PDF. Programu nyingi tayari zina Save as PDF.",
            "You don't need paid software to create a PDF. Most programs already have Save as PDF.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Kutoka", "From"), l("Jinsi", "How")],
              rows: [
                [
                  l("Word / Excel / PowerPoint", "Word / Excel / PowerPoint"),
                  l(
                    "File → Save As → chagua PDF, au File → Export → Create PDF",
                    "File → Save As → choose PDF, or File → Export → Create PDF",
                  ),
                ],
                [
                  l("Google Docs / Sheets", "Google Docs / Sheets"),
                  l(
                    "File → Download → PDF Document (.pdf)",
                    "File → Download → PDF Document (.pdf)",
                  ),
                ],
                [
                  l("Programu yoyote", "Any program"),
                  l(
                    "Ctrl + P → Printer: Microsoft Print to PDF au Save as PDF",
                    "Ctrl + P → Printer: Microsoft Print to PDF or Save as PDF",
                  ),
                ],
                [
                  l("Karatasi (kuscan)", "Paper (scanning)"),
                  l(
                    "Google Drive app → + → Scan, au Adobe Scan, au Microsoft Lens",
                    "Google Drive app → + → Scan, or Adobe Scan, or Microsoft Lens",
                  ),
                ],
              ],
            },
            { k: "h", t: l("OCR: kufanya maandishi yatafutike", "OCR: making text searchable") },
            {
              k: "p",
              t: l(
                "PDF iliyoscanwa ni picha tu, huwezi kutafuta neno ndani yake. OCR (Optical Character Recognition) inasoma picha na kuigeuza kuwa maandishi. Adobe Scan na Microsoft Lens zinafanya OCR yenyewe.",
                "A scanned PDF is just a picture; you can't search inside it. OCR (Optical Character Recognition) reads the picture and turns it into text. Adobe Scan and Microsoft Lens run OCR automatically.",
              ),
            },
            {
              k: "tip",
              t: l(
                "Ukiscan kwa simu: weka karatasi juu ya meza yenye rangi nyeusi, mwanga wa kutosha, na shikilia simu sambamba na karatasi.",
                "When scanning with a phone: put the paper on a dark table, use good light, and hold the phone parallel to the page.",
              ),
            },
          ],
          quiz: [
            {
              q: l(
                "Kutoka Google Docs, PDF inapatikana kwa?",
                "From Google Docs you get a PDF with?",
              ),
              options: [
                l("File → Download → PDF", "File → Download → PDF"),
                l("Insert → PDF", "Insert → PDF"),
                l("Tools → PDF", "Tools → PDF"),
                l("Haiwezekani", "It's not possible"),
              ],
              answer: 0,
              why: l("Download inatoa nakala ya PDF.", "Download gives you a PDF copy."),
            },
            {
              q: l("OCR inafanya nini?", "What does OCR do?"),
              options: [
                l("Inabana faili", "Compresses the file"),
                l(
                  "Inageuza maandishi ya picha kuwa maandishi halisi",
                  "Turns text in an image into real text",
                ),
                l("Inaweka nenosiri", "Adds a password"),
                l("Inachapisha", "Prints"),
              ],
              answer: 1,
              why: l(
                "Baada ya OCR unaweza kutafuta na kunakili maneno.",
                "After OCR you can search and copy words.",
              ),
            },
            {
              q: l(
                "Ukiwa huna kitufe cha Save as PDF, unaweza kutumia?",
                "If there's no Save as PDF button, you can use?",
              ),
              options: [
                l("Print to PDF", "Print to PDF"),
                l("Screenshot", "Screenshot"),
                l("Email", "Email"),
                l("Copy Paste", "Copy Paste"),
              ],
              answer: 0,
              why: l("Ctrl + P na uchague printer ya PDF.", "Ctrl + P and choose the PDF printer."),
            },
          ],
        },
      ],
    },
    {
      title: l("Kuhariri PDF", "Editing PDFs"),
      level: "beginner",
      lessons: [
        {
          id: "pdf-organize",
          title: l(
            "Kupanga kurasa: zungusha, futa, hamisha",
            "Organising pages: rotate, delete, move",
          ),
          minutes: 8,
          intro: l(
            "Mara nyingi PDF iliyoscanwa ina ukurasa uliopinduka, ukurasa mtupu, au kurasa zisizo kwa mpangilio. Unarekebisha kwenye Organize Pages.",
            "A scanned PDF often has an upside-down page, a blank page, or pages out of order. You fix them in Organize Pages.",
          ),
          blocks: [
            {
              k: "list",
              ordered: true,
              items: [
                l(
                  "Fungua PDF → Organize Pages (Acrobat) au Page Thumbnails.",
                  "Open the PDF → Organize Pages (Acrobat) or Page Thumbnails.",
                ),
                l(
                  "Bofya ukurasa kuuchagua. Ctrl + bofya kuchagua kurasa kadhaa.",
                  "Click a page to select it. Ctrl + click to select several.",
                ),
                l(
                  "Rotate inazungusha 90° kila ukibofya. Mara mbili = 180°.",
                  "Rotate turns 90° per click. Twice = 180°.",
                ),
                l(
                  "Delete inaondoa ukurasa. Buruta au tumia mishale kusogeza.",
                  "Delete removes a page. Drag or use the arrows to move it.",
                ),
                l("Hifadhi (Ctrl + S) ukimaliza.", "Save (Ctrl + S) when you're done."),
              ],
            },
            {
              k: "tip",
              t: l(
                'Kuzungusha kwa "View → Rotate View" kunabadilisha mwonekano kwako tu. Ili mabadiliko yahifadhiwe, zungusha kwenye Organize Pages.',
                '"View → Rotate View" only changes what you see. To save the change, rotate in Organize Pages.',
              ),
            },
          ],
          lab: {
            kind: "pdf",
            task: l(
              "Rekebisha Report.pdf: zungusha ukurasa uliopinduka (Utangulizi), futa ukurasa mtupu, na weka Matokeo kabla ya Hitimisho.",
              "Fix Report.pdf: turn the upside-down page (Introduction) upright, delete the blank page, and put Results before Conclusion.",
            ),
            files: [
              {
                name: "Report.pdf",
                sizeKb: 1450,
                pages: [
                  { id: "p1", title: l("Jalada", "Cover") },
                  { id: "p2", title: l("Utangulizi", "Introduction"), rotation: 180 },
                  { id: "p3", title: "", blank: true },
                  { id: "p4", title: l("Hitimisho", "Conclusion") },
                  { id: "p5", title: l("Matokeo", "Results") },
                ],
              },
            ],
            checks: [
              { type: "upright", label: l("Kurasa zote ziko wima", "All pages are upright") },
              {
                type: "removed",
                id: "p3",
                label: l("Ukurasa mtupu umefutwa", "The blank page is deleted"),
              },
              {
                type: "order",
                ids: ["p1", "p2", "p5", "p4"],
                label: l(
                  "Mpangilio: Jalada, Utangulizi, Matokeo, Hitimisho",
                  "Order: Cover, Introduction, Results, Conclusion",
                ),
              },
            ],
            hint: l(
              "Chagua Utangulizi, bofya Zungusha mara 2. Chagua ukurasa mtupu, Futa. Chagua Matokeo, bofya mshale wa kushoto.",
              "Select Introduction, click Rotate twice. Select the blank page, Delete. Select Results, click the left arrow.",
            ),
          },
          quiz: [
            {
              q: l(
                "Ukurasa uliopinduka juu chini unahitaji kuzungushwa kwa digrii ngapi?",
                "An upside-down page needs rotating by how many degrees?",
              ),
              options: [l("90", "90"), l("180", "180"), l("270", "270"), l("360", "360")],
              answer: 1,
              why: l("180° ni nusu ya mzunguko.", "180° is half a turn."),
            },
            {
              q: l(
                "Kuchagua kurasa kadhaa kwa pamoja unashikilia?",
                "To select several pages you hold?",
              ),
              options: [l("Alt", "Alt"), l("Ctrl", "Ctrl"), l("Esc", "Esc"), l("Tab", "Tab")],
              answer: 1,
              why: l(
                "Ctrl + bofya inaongeza kwenye uchaguzi.",
                "Ctrl + click adds to the selection.",
              ),
            },
            {
              q: l(
                "Rotate View inahifadhi mabadiliko kwenye faili?",
                "Does Rotate View save the change in the file?",
              ),
              options: [
                l("Ndiyo", "Yes"),
                l("Hapana, ni mwonekano tu", "No, it only changes the view"),
                l("Kwenye simu tu", "Only on phones"),
                l("Ukichapisha tu", "Only when printing"),
              ],
              answer: 1,
              why: l(
                "Tumia Organize Pages ili mabadiliko yabaki.",
                "Use Organize Pages to keep the change.",
              ),
            },
          ],
        },
        {
          id: "pdf-merge-split",
          title: l("Kuunganisha na kugawanya PDF", "Merging and splitting PDFs"),
          minutes: 8,
          intro: l(
            "Maombi ya kazi mara nyingi yanataka faili MOJA: barua, CV na vyeti. Merge inaziunganisha. Split (Extract) inatoa kurasa unazotaka tu.",
            "Job applications often ask for ONE file: letter, CV and certificates. Merge joins them. Split (Extract) pulls out only the pages you need.",
          ),
          blocks: [
            { k: "h", t: l("Merge (Combine Files)", "Merge (Combine Files)") },
            {
              k: "list",
              ordered: true,
              items: [
                l(
                  "Acrobat: Tools → Combine Files. PDF24 / iLovePDF: Merge PDF.",
                  "Acrobat: Tools → Combine Files. PDF24 / iLovePDF: Merge PDF.",
                ),
                l(
                  "Ongeza faili zote, zipange kwa mpangilio sahihi (barua kwanza).",
                  "Add all the files and put them in the right order (letter first).",
                ),
                l(
                  "Combine → hifadhi kwa jina wazi, mf. Maombi_Asha_Mwakyusa.pdf.",
                  "Combine → save with a clear name, e.g. Application_Asha_Mwakyusa.pdf.",
                ),
              ],
            },
            { k: "h", t: l("Split / Extract", "Split / Extract") },
            {
              k: "p",
              t: l(
                "Kama unataka kurasa 2 tu kati ya 40, chagua kurasa hizo kisha Extract. Utapata faili jipya lenye kurasa hizo, faili la awali halibadiliki.",
                "If you need only 2 pages out of 40, select them and Extract. You get a new file with just those pages; the original stays the same.",
              ),
            },
          ],
          lab: {
            kind: "pdf",
            task: l(
              "Unganisha Letter.pdf (barua) na Certificates.pdf (vyeti) kuwa faili moja (barua kwanza). Kisha toa (Split) vyeti vya 2 na 3 kwenda faili jipya.",
              "Merge Letter.pdf and Certificates.pdf into one file (letter first). Then extract (Split) certificates 2 and 3 into a new file.",
            ),
            files: [
              {
                name: "Letter.pdf",
                sizeKb: 180,
                pages: [{ id: "b1", title: l("Barua ya maombi", "Application letter") }],
              },
              {
                name: "Certificates.pdf",
                sizeKb: 2100,
                pages: [
                  { id: "c1", title: l("Cheti 1: Kidato cha 4", "Certificate 1: Form 4") },
                  { id: "c2", title: l("Cheti 2: Diploma", "Certificate 2: Diploma") },
                  { id: "c3", title: l("Cheti 3: Excel", "Certificate 3: Excel") },
                ],
              },
            ],
            checks: [
              {
                type: "merged",
                label: l("Faili zimeunganishwa kuwa moja", "Files are merged into one"),
              },
              {
                type: "order",
                ids: ["b1", "c1", "c2", "c3"],
                label: l("Barua iko mwanzo", "The letter comes first"),
              },
              {
                type: "extracted",
                ids: ["c2", "c3"],
                label: l(
                  "Vyeti 2 na 3 vimetolewa kwenye faili jipya",
                  "Certificates 2 and 3 extracted to a new file",
                ),
              },
            ],
            hint: l(
              "Bofya Unganisha. Kisha chagua cheti 2, Ctrl + bofya cheti 3, bofya Toa kurasa.",
              "Click Merge. Then select certificate 2, Ctrl + click certificate 3, click Extract pages.",
            ),
          },
          quiz: [
            {
              q: l(
                "Kuunganisha faili tatu kuwa moja kunaitwa?",
                "Joining three files into one is called?",
              ),
              options: [
                l("Split", "Split"),
                l("Merge / Combine", "Merge / Combine"),
                l("Compress", "Compress"),
                l("Redact", "Redact"),
              ],
              answer: 1,
              why: l("Merge = unganisha.", "Merge = join."),
            },
            {
              q: l(
                "Ukifanya Extract, faili la awali linakuwaje?",
                "After Extract, what happens to the original file?",
              ),
              options: [
                l("Linafutwa", "It is deleted"),
                l("Linabaki vilevile", "It stays the same"),
                l("Linakuwa tupu", "It becomes empty"),
                l("Linabanwa", "It is compressed"),
              ],
              answer: 1,
              why: l(
                "Extract inatengeneza nakala ya kurasa ulizochagua.",
                "Extract makes a copy of the chosen pages.",
              ),
            },
            {
              q: l("Jina bora la faili la maombi ni?", "The best name for an application file is?"),
              options: [
                l("scan001.pdf", "scan001.pdf"),
                l("Maombi_Asha_Mwakyusa.pdf", "Application_Asha_Mwakyusa.pdf"),
                l("new.pdf", "new.pdf"),
                l("final final 2.pdf", "final final 2.pdf"),
              ],
              answer: 1,
              why: l(
                "Anayepokea anajua mara moja ni la nani na ni nini.",
                "The receiver knows at once whose file it is and what it is.",
              ),
            },
          ],
        },
        {
          id: "pdf-sign",
          title: l("Kujaza fomu na kusaini", "Filling forms and signing"),
          minutes: 7,
          intro: l(
            "Huhitaji kuchapisha, kusaini kwa kalamu na kuscan tena. Fill & Sign inakuwezesha kujaza na kusaini moja kwa moja.",
            "You don't need to print, sign with a pen and scan again. Fill & Sign lets you fill and sign directly.",
          ),
          blocks: [
            {
              k: "list",
              ordered: true,
              items: [
                l(
                  "Fungua PDF kwenye Acrobat Reader → Fill & Sign.",
                  "Open the PDF in Acrobat Reader → Fill & Sign.",
                ),
                l(
                  "Bofya kwenye kisanduku cha fomu na uandike (jina, tarehe).",
                  "Click a form field and type (name, date).",
                ),
                l(
                  "Sign → Add Signature: andika, chora kwa kipanya, au weka picha ya sahihi yako.",
                  "Sign → Add Signature: type it, draw it with the mouse, or use a picture of your signature.",
                ),
                l("Iweke mahali pake, kisha hifadhi.", "Place it where it belongs, then save."),
              ],
            },
            { k: "h", t: l("Maoni na kuangazia", "Comments and highlights") },
            {
              k: "p",
              t: l(
                "Comment → Highlight, Sticky Note na Strikethrough ni za kukagua hati ya mtu mwingine bila kubadilisha maandishi yake.",
                "Comment → Highlight, Sticky Note and Strikethrough let you review someone's document without changing their text.",
              ),
            },
            {
              k: "warn",
              t: l(
                "Sahihi ya picha si sawa na sahihi ya kidijitali yenye cheti (digital signature). Kwa mikataba mikubwa, uliza kama inahitajika sahihi ya kidijitali iliyothibitishwa.",
                "A picture of a signature is not the same as a certificate-based digital signature. For important contracts, ask whether a verified digital signature is required.",
              ),
            },
          ],
          lab: {
            kind: "pdf",
            task: l(
              "Kwenye Contract.pdf, jaza jina lako kwenye fomu ya ukurasa wa 3, kisha weka sahihi kwenye ukurasa huo.",
              "In Contract.pdf, fill in your name on the form on page 3, then sign that page.",
            ),
            files: [
              {
                name: "Contract.pdf",
                sizeKb: 640,
                pages: [
                  { id: "k1", title: l("Mkataba wa mafunzo kazini", "Internship agreement") },
                  { id: "k2", title: l("Masharti", "Terms") },
                  { id: "k3", title: l("Sahihi za pande zote", "Signatures"), form: true },
                ],
              },
            ],
            checks: [
              {
                type: "filled",
                id: "k3",
                label: l("Jina limejazwa ukurasa wa 3", "Name filled in on page 3"),
              },
              { type: "signed", id: "k3", label: l("Ukurasa wa 3 umesainiwa", "Page 3 is signed") },
            ],
            hint: l(
              "Chagua ukurasa wa 3, bofya Jaza fomu, andika jina, Hifadhi. Kisha Weka sahihi.",
              "Select page 3, click Fill form, type the name, Save. Then click Sign.",
            ),
          },
          quiz: [
            {
              q: l(
                "Kipengele cha Acrobat Reader cha kujaza na kusaini ni?",
                "The Acrobat Reader feature for filling and signing is?",
              ),
              options: [
                l("Organize Pages", "Organize Pages"),
                l("Fill & Sign", "Fill & Sign"),
                l("Combine Files", "Combine Files"),
                l("Protect", "Protect"),
              ],
              answer: 1,
              why: l("Fill & Sign ni bure kwenye Reader.", "Fill & Sign is free in Reader."),
            },
            {
              q: l(
                "Kukagua hati bila kubadili maandishi unatumia?",
                "To review a document without changing its text you use?",
              ),
              options: [
                l("Comments / Highlight", "Comments / Highlight"),
                l("Delete", "Delete"),
                l("Merge", "Merge"),
                l("Compress", "Compress"),
              ],
              answer: 0,
              why: l("Maoni yanaonekana juu ya maandishi.", "Comments sit on top of the text."),
            },
            {
              q: l(
                "Picha ya sahihi ni sawa na sahihi ya kidijitali yenye cheti?",
                "Is a picture of a signature the same as a certificate-based digital signature?",
              ),
              options: [l("Ndiyo", "Yes"), l("Hapana", "No")],
              answer: 1,
              why: l(
                "Sahihi ya kidijitali inathibitishwa kwa cheti cha usalama.",
                "A digital signature is verified with a security certificate.",
              ),
            },
          ],
        },
        {
          id: "pdf-protect",
          title: l("Kubana, kulinda na kuficha taarifa", "Compress, protect and redact"),
          minutes: 8,
          intro: l(
            "Barua pepe nyingi zinakubali hadi 25 MB, na fomu nyingi za mtandaoni hadi 2 au 5 MB. Kubana kunapunguza ukubwa; nenosiri linalinda.",
            "Most email allows up to 25 MB and many online forms only 2 or 5 MB. Compressing reduces the size; a password protects it.",
          ),
          blocks: [
            {
              k: "table",
              head: [l("Kazi", "Task"), l("Acrobat", "Acrobat"), l("Zana za bure", "Free tools")],
              rows: [
                [l("Kubana", "Compress"), "Tools → Compress PDF", "PDF24, iLovePDF → Compress"],
                [
                  l("Nenosiri la kufungua", "Password to open"),
                  "Tools → Protect → Encrypt with Password",
                  "PDF24 → Protect PDF",
                ],
                [
                  l("Kuzuia kunakili/kuchapisha", "Prevent copy/print"),
                  "Protect → Restrict Editing",
                  "PDF24 → Protect PDF",
                ],
                [
                  l("Kuficha taarifa kabisa", "Hide information permanently"),
                  "Tools → Redact",
                  l("Inahitaji Acrobat Pro au sawa", "Needs Acrobat Pro or similar"),
                ],
              ],
            },
            {
              k: "warn",
              t: l(
                "Kufunika maandishi kwa kisanduku cheusi SI redaction. Mtu anaweza kunakili maandishi yaliyo chini. Tumia Redact, inayoondoa maandishi kabisa.",
                "Covering text with a black box is NOT redaction. Someone can still copy the text underneath. Use Redact, which removes the text for good.",
              ),
            },
            {
              k: "tip",
              t: l(
                "Tuma nenosiri kwa njia tofauti na faili: faili kwa barua pepe, nenosiri kwa SMS au WhatsApp.",
                "Send the password a different way from the file: the file by email, the password by SMS or WhatsApp.",
              ),
            },
          ],
          lab: {
            kind: "pdf",
            task: l(
              "Scans.pdf ni 8.4 MB lakini fomu inakubali hadi 3 MB. Ibane iwe chini ya 3 MB, kisha iwekee nenosiri.",
              "Scans.pdf is 8.4 MB but the form accepts up to 3 MB. Compress it below 3 MB, then add a password.",
            ),
            files: [
              {
                name: "Scans.pdf",
                sizeKb: 8600,
                pages: [
                  { id: "s1", title: l("Kitambulisho", "ID card") },
                  { id: "s2", title: l("Cheti cha kuzaliwa", "Birth certificate") },
                  { id: "s3", title: l("Picha", "Photo") },
                ],
              },
            ],
            checks: [
              {
                type: "maxSize",
                kb: 3072,
                label: l("Ukubwa ni chini ya 3 MB", "Size is under 3 MB"),
              },
              { type: "protected", label: l("Faili lina nenosiri", "The file has a password") },
            ],
            hint: l(
              "Bofya Banisha, kisha Weka nenosiri (angalau herufi 4) na Hifadhi.",
              "Click Compress, then Set password (at least 4 characters) and Save.",
            ),
          },
          quiz: [
            {
              q: l(
                "Njia sahihi ya kuficha namba ya kitambulisho kwenye PDF ni?",
                "The right way to hide an ID number in a PDF is?",
              ),
              options: [
                l("Kisanduku cheusi juu yake", "A black box over it"),
                l("Redact", "Redact"),
                l("Kubadili rangi kuwa nyeupe", "Changing the colour to white"),
                l("Kupunguza ukubwa wa herufi", "Making the font small"),
              ],
              answer: 1,
              why: l(
                "Redact inaondoa maandishi, si kuyafunika tu.",
                "Redact removes the text instead of just covering it.",
              ),
            },
            {
              q: l(
                "Unatumaje nenosiri la PDF kwa usalama?",
                "How should you send a PDF's password safely?",
              ),
              options: [
                l("Kwenye barua pepe ile ile", "In the same email"),
                l("Kwa njia nyingine (SMS/WhatsApp)", "By another channel (SMS/WhatsApp)"),
                l("Kwenye jina la faili", "In the file name"),
                l("Haina haja", "No need"),
              ],
              answer: 1,
              why: l(
                "Mtu akipata barua pepe, asipate na nenosiri.",
                "If someone gets the email, they shouldn't get the password too.",
              ),
            },
            {
              q: l("Kwa nini kubana PDF?", "Why compress a PDF?"),
              options: [
                l("Kuongeza ubora", "To improve quality"),
                l(
                  "Kutimiza kikomo cha ukubwa cha barua pepe/fomu",
                  "To meet email/form size limits",
                ),
                l("Kuongeza kurasa", "To add pages"),
                l("Kuweka sahihi", "To sign it"),
              ],
              answer: 1,
              why: l("Fomu nyingi zinakataa faili kubwa.", "Many forms reject large files."),
            },
          ],
        },
      ],
    },
    pdfIntermediate,
    pdfAdvanced,
  ],
};
