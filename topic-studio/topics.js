window.KPVK_RESEARCH_TOPICS = [
  {
    "id": 1,
    "slug": "sustainability-indicators",
    "label": "Sustainable development indicators",
    "title": "Economic, social, and environmental challenges of the 21st century, sustainability, sustainable development",
    "staff": "Iván Zádori / Roland Nagy",
    "method": "Secondary analysis of indicators",
    "access": "desk",
    "sourceType": "Public numerical data",
    "interest": "Compare trends",
    "question": "How did real GDP per person, difficulty heating homes and the renewable energy share change in Hungary and Austria from 2015 to 2023?",
    "why": "Three series show whether economic, social and environmental indicators moved in the same direction. Each retains its own unit and meaning.",
    "unit": "One country in one year. Each country-year has up to three indicator values.",
    "sample": "Include Hungary and Austria for all nine years from 2015 through 2023. Expect 18 country-years and up to 54 numeric values. This is a bounded comparison of two neighbours.",
    "collect": [
      "Export the three Eurostat tables in Tool A. Select annual data and the same country and time filters in each table. Keep the original files with the download date.",
      "Enter one row per country, year and indicator. Copy observation flags and units. Mark an unavailable value NA. Use Tool B when definitions change."
    ],
    "pilot": "Extract the first and last year for Hungary. Ask a peer to reproduce one number from the source filters before you complete the panel.",
    "analysis": "Plot one line per country in each of three panels. Rebase real GDP per person to 2015 = 100 within each country if its baseline is valid. For both shares subtract the 2015 value from the 2023 value and report percentage points. Mark missing years and series breaks.",
    "claim": "You can describe the direction and size of change for each series in these two countries.",
    "limit": "National averages hide inequalities within countries. Parallel trends alone cannot identify an effect of renewables on heating hardship. A break may make an endpoint comparison inappropriate.",
    "alt": "With one complete national series, compare periods within Hungary and narrow the question. To examine explanations, add a bounded analysis of energy-policy documents.",
    "ethics": "Use public aggregate data. Keep the dataset code, extraction date, exact filters and flags beside every reported result.",
    "timeline": "Week 1: check filters and pilot the endpoint values. Week 2: extract and verify the panel. Week 3: graph three trends, annotate breaks and write 200 words.",
    "deliverable": "Three small line charts, a country-by-indicator change table and one sentence that explains a limit.",
    "tools": [
      {
        "name": "Indicator dictionary and extraction sheet",
        "use": "In the Eurostat Data Browser select years 2015–2023, Hungary and Austria. Record one observation on each line of the CSV. The denominator is part of the definition.",
        "cols": [
          "Series and source",
          "Selection to keep fixed",
          "Unit to record"
        ],
        "rows": [
          [
            "Economic · sdg_08_10",
            "Real GDP per capita in chain-linked volumes. Select one constant-price euro series and the same reference year in both countries.",
            "Constant-price euros per person. Copy reference year."
          ],
          [
            "Social · sdg_07_60",
            "Population unable to keep home adequately warm. Choose total population across poverty statuses.",
            "Percent of the population"
          ],
          [
            "Environmental · sdg_07_40",
            "Renewables as a share of gross final energy consumption. Choose the overall total across sectors.",
            "Percent of gross final energy consumption"
          ]
        ],
        "instruction": "Write NA for an unavailable observation and keep its original flag. Retain the raw value before making a chart index. Enter a stable table URL and an extraction date.",
        "fields": [
          "country",
          "year",
          "indicator_code",
          "selected_filters",
          "unit_reference_year",
          "value_or_NA",
          "original_flag",
          "source_URL",
          "retrieved_on"
        ],
        "sheet": "indicator-extraction",
        "blankRows": [
          [
            "HU",
            "2015",
            "sdg_08_10",
            "",
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "AT",
            "2015",
            "sdg_08_10",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      },
      {
        "name": "Comparability decision log",
        "use": "Complete one line per issue before subtracting values or joining periods. A peer should be able to reproduce the decision from your note.",
        "cols": [
          "Check",
          "Decision rule"
        ],
        "rows": [
          [
            "Unit",
            "Compare values only after confirming both countries use the same unit and reference year. Index GDP within country when comparing growth."
          ],
          [
            "Denominator",
            "Reject a sectoral energy share or poverty subgroup when the other series uses the overall population or total energy."
          ],
          [
            "Missing year",
            "Leave a gap. If an endpoint is missing, report the available years explicitly or withhold the change."
          ],
          [
            "Break or estimate",
            "Copy the flag and consult its metadata. Split the line at an unresolved break. Label estimated or provisional figures."
          ],
          [
            "Direction",
            "An increase in the heating-hardship share means more people report difficulty. Explain direction separately for each indicator."
          ]
        ],
        "instruction": "For a flagged series record the metadata link and your decision, such as retain with a note, split at the break or withhold an endpoint calculation.",
        "fields": [
          "country",
          "indicator",
          "year_or_span",
          "issue_or_flag",
          "metadata_URL",
          "decision",
          "reason",
          "reviewer_code"
        ],
        "sheet": "comparability-log",
        "blankRows": [
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      }
    ],
    "practice": {
      "prompt": "In a fictional series the renewable share rises from 18% to 24%. A classmate says heating hardship must have fallen. What can you report from these two values?",
      "options": [
        "Renewables rose by 6 percentage points. Heating hardship needs its own series.",
        "Renewables rose by 6% and heating hardship fell.",
        "Households switched energy sources because electricity became cheaper."
      ],
      "correct": 0,
      "feedback": "24 − 18 = 6 percentage points. The relative rise is 6/18 ≈ 33%. Neither the direction of hardship nor a household mechanism can be inferred from this series."
    },
    "sources": [
      [
        "Eurostat · real GDP per capita",
        "https://ec.europa.eu/eurostat/databrowser/view/sdg_08_10/default/line?lang=en"
      ],
      [
        "Eurostat · heating hardship by poverty status",
        "https://ec.europa.eu/eurostat/databrowser/product/view/sdg_07_60"
      ],
      [
        "Eurostat · renewable energy share by sector",
        "https://ec.europa.eu/eurostat/databrowser/product/view/sdg_07_40?lang=en"
      ]
    ]
  },
  {
    "id": 2,
    "slug": "sustainability-learning",
    "label": "Learning about local and global choices",
    "title": "Environmental education, education for sustainability, global education",
    "staff": "Iván Zádori",
    "method": "Paired before-and-after learning tasks",
    "access": "people",
    "sourceType": "Adult learners’ written responses",
    "interest": "Examine learning",
    "question": "How do adult learners’ explanations of a campus purchasing decision change after a short lesson on global supply chains?",
    "why": "Two comparable prompts make changes in what each learner can explain visible. They test reasoning about a local decision and its wider consequences.",
    "unit": "One consenting adult learner with a matched pair of written responses.",
    "sample": "Invite one accessible group of around 12–20 adults. Participation in the research is optional. Describe the recruitment setting and report how many pairs could be matched.",
    "collect": [
      "Give each volunteer a random two-part code. Alternate AB and BA prompt order across the group and collect the first four-minute response.",
      "Teach a ten-minute mini-lesson using a third product, then collect the other four-minute response. Use the same time and instructions. Shuffle and mask phase labels before scoring."
    ],
    "pilot": "Try both prompts with two adults. Ask what each thought the question required. Revise vocabulary, timing or unequal difficulty before the study.",
    "analysis": "Score each response 0–6 with Tool B. Match codes, calculate after minus before, and report the median paired change and counts improved, unchanged and lower. Count incomplete pairs separately and check whether the two prompt orders look different.",
    "claim": "You can describe the change in demonstrated reasoning among the matched volunteers after this lesson.",
    "limit": "A single group cannot isolate the effect of the lesson. Practice, prompt difficulty and expectations can change scores. A written response cannot establish later purchasing behaviour.",
    "alt": "If recruitment is unavailable, code public lesson plans for opportunities to practise global reasoning. Change the question to what the plans invite learners to explain.",
    "ethics": "Invite adults privately and keep the learning activity available to everyone. Research use is voluntary and independent of grading. Keep no list linking names to codes.",
    "timeline": "Week 1: check local permission, test parallel prompts and scoring. Week 2: run the session. Week 3: mask, double-score a subset and analyse pairs.",
    "deliverable": "A 0–6 paired score table, one distribution of changes and two de-identified examples with an explanation of their scores.",
    "tools": [
      {
        "name": "Parallel learner prompts and lesson script",
        "use": "Print two slips with the same random code. Write the assigned prompt letter and phase on the reverse. Give four minutes for each response. Alternate the order AB, BA, AB, BA.",
        "cols": [
          "Material",
          "Words to use in class"
        ],
        "rows": [
          [
            "Prompt A · cocoa",
            "A campus café must choose a cocoa supplier. One offers a lower price. Another reports better conditions for growers. Recommend one question to ask before buying. Explain a local–global link, whose interests differ, and evidence that could change your advice."
          ],
          [
            "Prompt B · coffee",
            "A campus café must choose a coffee supplier. One offers a lower price. Another reports better conditions for growers. Recommend one question to ask before buying. Explain a local–global link, whose interests differ, and evidence that could change your advice."
          ],
          [
            "Ten-minute lesson · tea",
            "2 min: trace campus tea purchases back to growers. 3 min: map the café, growers and students. 3 min: discuss how a lower price might reach a grower and what evidence would test that claim. 2 min: compare two possible decisions."
          ],
          [
            "Response slip",
            "Random code ____   Prompt A / B   Before / after. Write three to five sentences. You may skip any question. Give your own reasoning."
          ]
        ],
        "instruction": "Remove phase and order information from copies used by scorers. Keep the file used for pairing separate from those copies.",
        "fields": [
          "random_code",
          "order_AB_or_BA",
          "phase",
          "prompt_A_or_B",
          "response_text"
        ],
        "sheet": "response-pairs",
        "blankRows": [
          [
            "",
            "AB",
            "before",
            "A",
            ""
          ],
          [
            "",
            "AB",
            "after",
            "B",
            ""
          ]
        ]
      },
      {
        "name": "Reasoning rubric and paired score sheet",
        "use": "Circle one descriptor in each row and sum the three scores. Score a brief answer by the reasoning it demonstrates. The rubric was written for this exercise and needs piloting for a new study.",
        "cols": [
          "Criterion",
          "0",
          "1",
          "2"
        ],
        "rows": [
          [
            "Local–global link",
            "No connection",
            "Names a campus and a producer issue",
            "Explains a plausible link between purchase and producer outcome"
          ],
          [
            "Perspectives",
            "No stakeholder interest",
            "Identifies one relevant interest",
            "Explains a trade-off between two stakeholders’ interests"
          ],
          [
            "Evidence",
            "No relevant evidence",
            "Names one relevant source or indicator",
            "Explains how a finding would change or qualify the advice"
          ]
        ],
        "instruction": "Double-score four responses independently. Record disagreements by criterion, discuss the anchors and rescore affected scripts. Example of a 2 on evidence: compare payments reaching growers under both offers and reconsider if the premium is retained upstream.",
        "fields": [
          "random_code",
          "order",
          "phase",
          "link_0_2",
          "perspectives_0_2",
          "evidence_0_2",
          "total_0_6",
          "scorer_code",
          "note"
        ],
        "sheet": "reasoning-scores",
        "blankRows": [
          [
            "",
            "",
            "before",
            "",
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "after",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      }
    ],
    "practice": {
      "prompt": "Fictional scores before→after are K1 2→4, K2 3→3, K3 4→3, K4 2→missing. Which summary uses the correct denominator?",
      "options": [
        "Two of four learners improved.",
        "One of three matched learners improved. The median change was 0.",
        "The lesson produced a two-point improvement in the group."
      ],
      "correct": 1,
      "feedback": "The three paired changes are +2, 0 and −1. Their median is 0. One improved, one stayed the same and one declined. K4 is reported as incomplete."
    },
    "sources": [
      [
        "UNESCO · education for sustainable development and learning dimensions",
        "https://www.unesco.org/en/sustainable-development/education/need-know"
      ],
      [
        "Bhattacherjee · research designs and measurement",
        "https://usq.pressbooks.pub/socialscienceresearch/"
      ]
    ]
  },
  {
    "id": 3,
    "slug": "campus-environmental-management",
    "label": "Campus management and awareness",
    "title": "Environmental management and environmental awareness",
    "staff": "Bernadett Szél / Katalin Keveházi",
    "method": "Structured site audit and short questionnaire",
    "access": "site",
    "sourceType": "Campus facilities and adult users",
    "interest": "Connect practice and awareness",
    "question": "What sorting guidance is available in two campus buildings, and how well do adult users identify the locally designated stream for clean office paper?",
    "why": "An audit captures what the institution provides. A short questionnaire captures recognition and perceived clarity. Putting the two alongside each other can identify a practical issue to investigate.",
    "unit": "Two distinct units: a station at a visit for the audit, and an adult respondent for the questionnaire. The building code connects the summaries.",
    "sample": "Select two accessible buildings. Map and select up to three stations in each with a documented rule. Revisit each twice. Aim for ten consenting adults per building across two time slots. Record the numbers approached and responding.",
    "collect": [
      "Agree access with the site and verify the local disposal rule for clean office paper with the site manager or written instructions. Prepare the same unbranded scenario card for both buildings.",
      "At each visit inspect the physical station only. Approach adult users at a neutral point away from the labels. Ask each person once and record building code and responses."
    ],
    "pilot": "Two observers independently audit one station, then clarify the definition of legibility. Ask two adults to explain what they think the disposal question means.",
    "analysis": "Use the first observation per station for a distinct-station count and the repeat for changes over time. Within each building, report the number of legible stations out of stations assessed and correct recognised streams out of valid Q2 answers. Show unsure and skipped separately.",
    "claim": "You can report available guidance at the observed stations and recognition among the adults who answered.",
    "limit": "A convenience sample can overrepresent frequent users. Responses and stations have different denominators. Their building-level agreement cannot establish an individual’s disposal behaviour.",
    "alt": "With site access only, keep the physical audit and narrow the question to management provision. With desk access only, compare the published sorting instructions and state that implementation is unknown.",
    "ethics": "Obtain site permission for the audit and recruitment. Ask for voluntary adult participation. Record facilities and anonymous answers only. Avoid photographs of people or observations of individual disposal.",
    "timeline": "Week 1: verify the local answer and map stations. Week 2: conduct two audit rounds and recruit in two slots. Week 3: summarise separately and compare.",
    "deliverable": "One side-by-side building table, raw denominators for each measure and a proposal for a clearer label or a follow-up study.",
    "tools": [
      {
        "name": "Waste station observation form",
        "use": "Allocate a building and station code. On each visit inspect unopened containers from the normal approach. Record what you can see without photographing users.",
        "cols": [
          "Field",
          "Recording rule"
        ],
        "rows": [
          [
            "Visit identity",
            "Building A/B, station ID, date, time slot, observer code. Reuse the same station ID on the second visit."
          ],
          [
            "Marked paper stream",
            "1 = a visible label identifies the locally approved stream for clean paper. 0 = no such mark. NA = station inaccessible."
          ],
          [
            "Legibility",
            "1 = observer can read the stream label from one metre on the normal approach. 0 = absent or unreadable. NA = cannot assess."
          ],
          [
            "Obstruction",
            "1 = object blocks access to the relevant opening, 0 = no visible obstruction, NA = cannot assess. No opening at all: enter NA and describe."
          ],
          [
            "Evidence note",
            "Describe the feature in neutral language, e.g. text covered on right side. Record a changed sign on the second visit."
          ]
        ],
        "instruction": "For the first-visit proportion exclude inaccessible stations and state their number. Treat a second visit as repeated observation of the same station.",
        "fields": [
          "building",
          "station_id",
          "visit",
          "date",
          "time_slot",
          "observer",
          "paper_mark_1_0_NA",
          "legible_1_0_NA",
          "obstruction_1_0_NA",
          "note"
        ],
        "sheet": "station-audit",
        "blankRows": [
          [
            "",
            "",
            "1",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "",
            "",
            "2",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      },
      {
        "name": "Four-item adult awareness questionnaire",
        "use": "Read aloud: We are studying how easy it is to identify waste streams in this building. It takes one minute. Taking part is voluntary. Please give no name. May I continue? If declined, count the approach only.",
        "cols": [
          "Item",
          "Prompt and response options"
        ],
        "rows": [
          [
            "Q1 · familiarity",
            "During the past seven days, on how many days did you use this building? 0 / 1–2 / 3–5 / 6–7 / skip."
          ],
          [
            "Q2 · recognition",
            "A clean sheet of office paper is ready for disposal. According to this building’s instructions, where should it go? Paper or locally labelled combined recycling / mixed residual waste / organic waste / other (brief answer) / unsure / skip."
          ],
          [
            "Q3 · clarity",
            "On your last visit, how clear were the sorting instructions? 1 very unclear / 2 unclear / 3 neither / 4 clear / 5 very clear / did not see instructions / skip."
          ],
          [
            "Q4 · improvement",
            "What, if anything, would make the relevant bin easier to identify? Optional, one short phrase."
          ]
        ],
        "instruction": "Before use enter the site-verified Q2 key in a separate note. Score valid answers correct or incorrect, retaining unsure as a separate category within valid responses. Exclude skips and report their count. Keep Q3 ordinal and group Q4 suggestions by theme.",
        "fields": [
          "building",
          "slot",
          "response_id",
          "Q1_days_band",
          "Q2_stream",
          "Q2_status_correct_incorrect_unsure_skip",
          "Q3_clarity_or_unseen",
          "Q4_suggestion"
        ],
        "sheet": "awareness-survey",
        "blankRows": [
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      }
    ],
    "practice": {
      "prompt": "Fictional Building A has readable labels at 2 of 3 assessed stations. Six of eight respondents identify the designated stream. Which sentence respects the two units?",
      "options": [
        "Eight of eleven observations show successful recycling.",
        "Readable signs made six adults recycle properly.",
        "Two of three stations had readable labels, and six of eight respondents recognised the stream."
      ],
      "correct": 2,
      "feedback": "Stations and respondents have different denominators. Recognition is a questionnaire result. An observed disposal action would need a different instrument."
    },
    "sources": [
      [
        "PTE Green University · campus sorting arrangements",
        "https://zoldegyetem.pte.hu/en/news/renewable_selective_waste_collection?theme=pte_bootstrap_zoldegyetem"
      ],
      [
        "OpenStax · surveys and observational methods",
        "https://openstax.org/books/introduction-sociology-3e/pages/2-2-research-methods"
      ]
    ]
  },
  {
    "id": 4,
    "slug": "education-levels-and-forms",
    "label": "Learning across educational settings",
    "title": "Environmental education and sustainability at various levels and forms of education",
    "staff": "Ildikó Szabó, Liberta Csonka-van Reijswoud",
    "method": "Structured content analysis",
    "access": "desk",
    "sourceType": "Lesson plans and community learning materials",
    "interest": "Analyse teaching materials",
    "question": "How do secondary-school lessons and community household-learning materials on food waste invite learners to make decisions and evaluate their results?",
    "why": "Identical coding rules make it possible to compare what two kinds of learning material ask a learner to do. Each finding can be traced to a specific instruction.",
    "unit": "One complete learner-facing activity, from its task instruction to its stated output.",
    "sample": "Use the Zero Waste Scotland secondary pack and US EPA household toolkit. Take the first four eligible activities in document order per setting, or all if fewer. Include activities requiring a learner action. Exclude publicity, duplicates and facilitator-only guidance.",
    "collect": [
      "Build a document register with publisher, edition, URL, audience, format and page. Record exclusions and retain a fixed copy or retrieval date.",
      "Mark activity boundaries before coding. Assign IDs and independently code the same two activities with a peer. Revise ambiguous anchors and code the remaining activities."
    ],
    "pilot": "Test one item per setting. If an activity continues across pages, keep one ID. If two tasks have separate instructions and outputs, split them and record why.",
    "analysis": "Count choice and evaluation scores separately by setting as n/N. Report how many had incomplete evidence. Compare one contrasting pair of extracts and explain the coding disagreement you resolved.",
    "claim": "You can compare the opportunities for choice and evaluation that appear in these sampled materials.",
    "limit": "The settings differ in country, publisher, audience and format. These cases cannot isolate the effects of age or educational level. Written opportunities do not establish what educators enacted.",
    "alt": "With matched access to educators, use semi-structured interviews about how they adapt a common activity. Narrow the question to reported adaptations and recruit adults with permission.",
    "ethics": "Use public documents, preserve attribution and keep extracts short. No pupils or household members are recruited in this design.",
    "timeline": "Week 1: select the two packs and test boundary rules. Week 2: code and reconcile. Week 3: build a matrix and explain two contrasting instructions.",
    "deliverable": "An activity register, two frequency tables with denominators and a short interpretation of the two settings.",
    "tools": [
      {
        "name": "Activity coding manual",
        "use": "Read the full learner instruction before assigning two independent codes. If the full instruction is available but contains no evidence for a criterion, assign 0. If part is unavailable, use U for unknown.",
        "cols": [
          "Score",
          "Choice of action",
          "Evaluation of results"
        ],
        "rows": [
          [
            "0",
            "The task prescribes the action, or asks only for recall.",
            "The learner is not asked to check an outcome."
          ],
          [
            "1",
            "The learner chooses between given actions or options.",
            "The learner records or describes an outcome."
          ],
          [
            "2",
            "The learner designs or adapts an action for a stated context.",
            "The learner compares the outcome with a criterion or baseline and interprets it."
          ],
          [
            "U",
            "Instructions needed to judge choice are unavailable.",
            "Instructions needed to judge evaluation are unavailable."
          ]
        ],
        "instruction": "Invented calibration item: Pick one of three storage tips. Weigh waste at the start and end of the week and explain the difference. Code choice 1 and evaluation 2. The options are supplied and the change must be interpreted.",
        "fields": [
          "activity_id",
          "coder",
          "choice_0_1_2_U",
          "choice_evidence",
          "evaluation_0_1_2_U",
          "evaluation_evidence",
          "uncertainty"
        ],
        "sheet": "independent-coding",
        "blankRows": [
          [
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      },
      {
        "name": "Activity register and reconciliation sheet",
        "use": "Copy one row per activity into the register. Indicate the audience and setting as the publisher describes them. Preserve the first independent codes before agreeing a final code.",
        "cols": [
          "Field",
          "What to enter"
        ],
        "rows": [
          [
            "Document and location",
            "Document ID, publisher and edition. Give page or section, retrieval date and a stable link."
          ],
          [
            "Inclusion decision",
            "Record an activity ID, audience and output. For exclusions record a reason such as duplicate, publicity or facilitator-only text."
          ],
          [
            "Evidence",
            "Paraphrase the instruction or copy a short phrase with a page reference. Note a task continuing onto another page."
          ],
          [
            "Disagreement",
            "Enter each coder’s pair of scores, the final pair, and the exact phrase or rule that resolved the difference."
          ],
          [
            "Denominator",
            "For each criterion count items scored 0, 1 or 2 as known. Report U separately. If only three activities qualify, use three as the starting sample."
          ]
        ],
        "instruction": "For a single-coder study, re-code two items after a delay and label this a repeat by the same coder. It cannot measure agreement between independent coders.",
        "fields": [
          "activity_id",
          "setting",
          "document_URL",
          "edition_date",
          "page_section",
          "learner_output",
          "include_reason",
          "coder_A_choice_eval",
          "coder_B_choice_eval",
          "final_choice",
          "final_evaluation",
          "resolution_note"
        ],
        "sheet": "activity-register",
        "blankRows": [
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      }
    ],
    "practice": {
      "prompt": "An invented task reads: Follow the provided recipe. Weigh leftovers and write down the weight. How would you code choice and evaluation?",
      "options": [
        "Choice 0, evaluation 1.",
        "Choice 1, evaluation 2.",
        "Choice 2, evaluation 0."
      ],
      "correct": 0,
      "feedback": "The action is prescribed, so choice is 0. Recording a weight without interpreting it against a baseline or a target meets evaluation level 1."
    },
    "sources": [
      [
        "Zero Waste Scotland · secondary school food waste resources",
        "https://www.zerowastescotland.org.uk/resources/food-waste-secondary-school-resources"
      ],
      [
        "US EPA · Food Too Good to Waste household toolkit",
        "https://www.epa.gov/sustainable-management-food/food-too-good-waste-implementation-guide-and-toolkit"
      ]
    ]
  },
  {
    "id": 5,
    "slug": "local-and-international-practice",
    "label": "Local and international practice",
    "title": "Local and international experiences and best Practices in environmental education",
    "staff": "Bernadett Szél / Katalin Keveházi",
    "method": "Comparative case study and transfer assessment",
    "access": "desk",
    "sourceType": "Programme descriptions and evaluation evidence",
    "interest": "Compare and adapt a practice",
    "question": "Which features of two online university sustainability courses could be adapted for a short KPVK session, and what evidence would justify testing them?",
    "why": "A common case protocol makes the features comparable. A transfer assessment asks which conditions and resources a feature needs in the receiving classroom.",
    "unit": "One named educational programme is one case. Use separate evidence records for each claim about it.",
    "sample": "Compare the Pécs online introduction to the SDGs with Edinburgh’s Introduction to Sustainability. Both are university-level online introductions. Identify their different duration, credit arrangements and audiences. Seek a second source for each case and record gaps.",
    "collect": [
      "Use the two official starting documents listed below. For each case search the exact programme title plus evaluation or learning outcomes and log the search and date.",
      "Extract one teaching feature and the evidence claimed for it. Record authorship and whether a second document repeats the same provider statement. Seek a learner artefact or evaluation with a stated method."
    ],
    "pilot": "Code one claim per case with a peer. Agree what will count as a documented feature, reported reach, measured learning or evidence of transfer.",
    "analysis": "Write one short account per case, then compare the same five fields across both. Rate the evidence for each claim before judging applicability to a 45-minute KPVK class. Mark unreported results unknown.",
    "claim": "You can justify a local pilot of a specific feature and specify the evidence needed to judge it.",
    "limit": "Published cases favour visible successes. Course length, credit and audience differ. Enrolment, publicity and provider descriptions alone cannot establish learning effectiveness or a universally best practice.",
    "alt": "With access to adult coordinators, add consent-based interviews on implementation barriers. Keep reported experience and independently measured outcomes in separate fields.",
    "ethics": "Use public sources and attribute programme descriptions. Keep full texts with their publishers. For an interview extension agree consent and quote attribution before collecting material.",
    "timeline": "Week 1: select sources and pilot the extraction grid. Week 2: build separate case records and check provenance. Week 3: compare evidence and design a local pilot.",
    "deliverable": "A two-case evidence table and a 150-word conditional transfer memo with a local pilot measure.",
    "tools": [
      {
        "name": "Case evidence extraction protocol",
        "use": "Open both official descriptions. The Pécs PDF contains several initiatives. Use section 2 for the SDG course. In the Edinburgh source use the Introduction to Sustainability course description. Extract the same fields for each.",
        "cols": [
          "Field",
          "Prompt for the analyst"
        ],
        "rows": [
          [
            "Context and audience",
            "Who can take this course, in which setting, with what duration and credit or participation arrangement? Mark unreported details unknown."
          ],
          [
            "Teaching feature",
            "What exactly is a learner invited to do? Record the source and page, section or heading. Separate the invitation from evidence that learners acted."
          ],
          [
            "Evidence category",
            "D = design description, R = reach or participation, O = measured outcome, U = unknown. Give a distinct row to each claim."
          ],
          [
            "Evidence quality",
            "For O record measure, denominator, timing and comparison if available. Label who produced the evidence and whether another source is independent."
          ],
          [
            "Missing or conflicting evidence",
            "Record an unsuccessful search and a rival explanation. If two sources conflict, retain both and explain the uncertainty."
          ]
        ],
        "instruction": "Starter contrast: the Pécs description specifies a semester-length credit-bearing course and an exam. Edinburgh describes a short introduction with a toolkit for action. Both examples document design. Outcome evidence requires separate inspection.",
        "fields": [
          "case",
          "source_URL",
          "retrieved_on",
          "section",
          "audience_and_duration",
          "feature_or_claim",
          "category_D_R_O_U",
          "measure_and_denom",
          "source_independence",
          "remaining_gap"
        ],
        "sheet": "case-evidence",
        "blankRows": [
          [
            "Pécs",
            "",
            "",
            "Section 2",
            "",
            "",
            "",
            "",
            "",
            ""
          ],
          [
            "Edinburgh",
            "",
            "",
            "Course content",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      },
      {
        "name": "Transfer assessment and local pilot memo",
        "use": "Choose a single teaching feature. Work across the four questions below. Record the decision as pilot, adapt and pilot, or defer. Justify it in two sentences.",
        "cols": [
          "Question",
          "What a defensible entry contains"
        ],
        "rows": [
          [
            "What transfers?",
            "Name one concrete learner action. Example: select a practical campus action and explain how success would be observed."
          ],
          [
            "Which conditions matter?",
            "Specify target learners, time, language, cost, staff or digital access. Record an important difference between the two cases."
          ],
          [
            "What adaptation is feasible?",
            "State what you would keep and change in a 45-minute seminar. Example: turn a multi-week assessment into a five-minute decision note."
          ],
          [
            "How would you judge it?",
            "Predefine a local pilot outcome, denominator and timing. Example: count completed notes naming a feasible action and measurable indicator out of all notes collected at the end."
          ],
          [
            "What would reverse your decision?",
            "Name a reason to stop or revise, such as no opportunity to practise the action or a measure that only tests recall."
          ]
        ],
        "instruction": "Use conditional language. A direct experience with one cohort or an untested adaptation is a proposal. Strong evidence for the source setting can still have limited relevance in the receiving setting.",
        "fields": [
          "feature",
          "receiving_setting",
          "source_evidence",
          "context_difference",
          "adaptation",
          "pilot_measure",
          "denominator_and_time",
          "decision",
          "reason_to_revise"
        ],
        "sheet": "transfer-pilot",
        "blankRows": [
          [
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
          ]
        ]
      }
    ],
    "practice": {
      "prompt": "A fictional course report gives 200 completions and no measure of learning. Which assertion can go into an evidence table?",
      "options": [
        "All 200 participants learned to make sustainable choices.",
        "The report documents reach. Learning and local transfer still need evidence.",
        "The course has stronger effects than a shorter local course."
      ],
      "correct": 1,
      "feedback": "Completions support reach (R). Measuring learning requires an observable outcome. Testing a feature in a KPVK seminar asks a further question about transfer."
    },
    "sources": [
      [
        "University of Pécs · online SDG course, section 2",
        "https://zoldegyetem.pte.hu/sites/zoldegyetem.pte.hu/files/sdg17_17_4_4_university_of_pecs_hungary.pdf"
      ],
      [
        "University of Edinburgh · Introduction to Sustainability",
        "https://sustainability.ed.ac.uk/take-action/training/introduction"
      ],
      [
        "Edinburgh student news · provider account of the same course",
        "https://www.ed.ac.uk/news/students/2024/introduction-to-sustainability-training"
      ]
    ]
  }
];
