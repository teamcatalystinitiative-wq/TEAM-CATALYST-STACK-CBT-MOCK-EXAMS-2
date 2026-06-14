/* EXECUTIVE PREMIUM MOCK EXAM QUESTION BANK */

function cleanText(value) {
  return String(value || "")
    .replace(/\r/g, "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseOptions(optionsText) {
  const normalized = String(optionsText || "").replace(/\r/g, " ").trim();
  const match = normalized.match(
    /^A[).:]\s*([\s\S]*?)\s+B[).:]\s*([\s\S]*?)\s+C[).:]\s*([\s\S]*?)\s+D[).:]\s*([\s\S]*?)$/i
  );

  if (!match) {
    return [];
  }

  return [cleanText(match[1]), cleanText(match[2]), cleanText(match[3]), cleanText(match[4])];
}

function extractQuestionBlocks(rawText) {
  const text = String(rawText || "")
    .replace(/\r/g, "")
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'");

  const firstQuestionIndex = text.search(/(?:QUESTION\s+1\b|Question\s+1:|1\.\s*QUESTION:)/i);
  const cropped = firstQuestionIndex >= 0 ? text.slice(firstQuestionIndex) : text;

  const tagged = cropped.replace(
    /(^|\n)\s*(QUESTION\s+\d+\b[\s\S]*?|Question\s+\d+:\s*|(?:\d+)\.\s*QUESTION:\s*)/gim,
    (_, prefix, marker) => `\n@@${marker}`
  );

  return tagged
    .split("\n@@")
    .map((chunk) => chunk.trim())
    .filter(Boolean);
}

function parseBatch(rawText, prefix) {
  const chunks = extractQuestionBlocks(rawText);

  return chunks.map((chunk, index) => {
    const normalized = cleanText(chunk);
    const correctMatch = normalized.match(/CORRECT ANSWER\s*:?\s*([A-D])/i);
    const explanationMatch = normalized.match(/EXPLANATION\/REFERENCE\s*:?\s*([\s\S]*)$/i);

    if (!correctMatch) {
      throw new Error(`Unable to find correct answer for ${prefix}-${index + 1}`);
    }

    const beforeCorrect = normalized.slice(0, correctMatch.index).trim();
    const explanation = explanationMatch ? cleanText(explanationMatch[1]) : "";

    const body = beforeCorrect
      .replace(/^(?:QUESTION\s+\d+\s+|Question\s+\d+:\s*|\d+\.\s*QUESTION:\s*)/i, "")
      .trim();

    const optionStart = body.search(/\sA[).:]\s*/i);

    if (optionStart < 0) {
      throw new Error(`Unable to locate options for ${prefix}-${index + 1}`);
    }

    const prompt = cleanText(body.slice(0, optionStart));
    const optionsText = body.slice(optionStart).replace(/^OPTIONS\s*:?\s*/i, "").trim();
    const options = parseOptions(optionsText);
    const correctIndex = "ABCD".indexOf(correctMatch[1].toUpperCase());

    if (options.length !== 4 || correctIndex < 0) {
      throw new Error(`Invalid options/correct answer for ${prefix}-${index + 1}`);
    }

    return {
      id: `${prefix}-${String(index + 1).padStart(3, "0")}`,
      prompt,
      options,
      correctIndex,
      explanation
    };
  });
}

const RAW_PSR_EXECUTIVE_PREMIUM = String.raw`PSR MOCK EXAMS EXECUTIVE PRENIUM
________________________________________
QUESTION 1 Under the Tenure Policy stipulated in Chapter 2 of the PSR 2021, what is the mandatory requirement for an officer holding the post of Director? OPTIONS A) The officer must be redeployed to a different Ministry after four years. B) The officer is eligible for a single four-year extension based on the "Public Service Excellence Award." C) The officer shall compulsorily retire upon serving eight years on the post, provided they have not reached the age of 60 or 35 years of service. D) The officer shall hold office for a non-renewable term of five years regardless of age. CORRECT ANSWER C EXPLANATION/REFERENCE Rule 020909 (and 020810(iv)(a)) states that a Director or its equivalent shall compulsorily retire upon serving eight years on the post, provided the officer would not have attained the retirement age of 60 years or spent 35 years of service.
QUESTION 2 In the Civil Service Competency Framework, which of the following is an ineffective behavior for a Level 16 Leader (Director) under the competency "Seeing the Big Picture"? OPTIONS A) Developing an in-depth insight into the technological impacts surrounding the Department. B) Focusing on short-term concerns and neglecting long-term thinking about evolving issues. C) Scanning the political context to develop long-term implementation strategies. D) Ensuring relevant policy area issues are effectively fed into strategy considerations. CORRECT ANSWER B EXPLANATION/REFERENCE The framework specifies that at Level 16 (Director), an ineffective leader is likely to focus on short-term concerns and neglect long-term thinking about evolving and future considerations.
QUESTION 3 According to the Nigerian Foreign Service Regulations (Chapter 18), what is the rule regarding the gainful employment of a spouse of an officer serving at a post abroad? OPTIONS A) Spouses may work at the Mission as locally engaged staff to save costs. B) Spouses are encouraged to seek local employment to enhance diplomatic ties. C) A spouse of an Officer in the Nigeria Foreign Service is prohibited from engaging in gainful employment. D) Spouses may only work if they possess a Higher National Diploma (HND) with Upper Credit. CORRECT ANSWER C EXPLANATION/REFERENCE Appendix C, Regulation No. 23 (3) (and 152) explicitly states: "A spouse of an Officer in the Nigeria Foreign Service is prohibited from engaging in gainful employment" while at post.
QUESTION 4 Under PSR 100307, all disciplinary procedures should be completed within a reasonable time, not exceeding: OPTIONS A) 30 days for junior staff and 60 days for senior staff. B) 60 days for junior staff and 90 days for senior staff. C) 90 days for junior staff and 120 days for senior staff. D) 60 days for junior staff and 180 days for senior staff. CORRECT ANSWER D EXPLANATION/REFERENCE Rule 100307 (xi) states that all disciplinary procedures should be completed within a reasonable time but not exceeding 60 days for junior staff and 180 days for senior staff, except where it involves criminal cases.
QUESTION 5 When calculating "Proportionate Leave" (Pro-rata) under Chapter 12, what is the minimum duration of service required for the period to be reckonable? OPTIONS A) Any period of service under 30 days is not reckonable. B) Any period of service less than one full calendar month is excluded. C) At least 15 working days must be completed. D) Calculation is strictly based on full years of service; partial months are ignored. CORRECT ANSWER A EXPLANATION/REFERENCE Rule 120212 clarifies that for the calculation of proportionate leave, any period of service under 30 days is not reckonable.
QUESTION 6 According to the guidelines for the Drafting of Schemes of Service, which of the following is true regarding "subjective" skills? OPTIONS A) Subjective skills like "good communication" should always be included for senior grades. B) Skills and aptitudes of a subjective nature, such as "a pleasant personality," should not be included. C) Subjective skills are permissible if they are listed as "desirable" rather than "essential." D) Subjective traits must be verified by a medical board before inclusion in a job description. CORRECT ANSWER B EXPLANATION/REFERENCE Guideline 23 for drafting schemes of service states that skills and aptitudes of a "subjective" nature, such as "a pleasant personality" or "a neat appearance," should not be included.
QUESTION 7 In the Success Profiles framework used for modern recruitment, how is "Ability" defined? OPTIONS A) The aptitude or potential to perform to the required standard. B) The specific professional skills and qualifications held by the candidate. C) The things we do regularly which result in effective performance. D) The knowledge of an activity or subject gained through involvement. CORRECT ANSWER A EXPLANATION/REFERENCE The Success Profile element of "Ability" is defined as the aptitude or potential to perform to the required standard.
QUESTION 8 Which of the following describes the correct handling of disciplinary proceedings against a female staff member during her maternity leave? OPTIONS A) The query must be answered in writing, but no physical appearance is required. B) The leave is automatically terminated to allow for the conclusion of the case within 60 days. C) Any disciplinary proceedings that might otherwise have been taken shall be postponed until the leave has expired. D) The officer is placed on half-pay (interdiction) until she resumes duty. CORRECT ANSWER C EXPLANATION/REFERENCE Rule 100306 stipulates that any disciplinary proceedings against a female staff shall be postponed until the maternity leave has expired.
QUESTION 9 In the administrative structure of Parastatals (Chapter 17), which officer is designated to perform the functions equivalent to those of a Permanent Secretary regarding disciplinary matters? OPTIONS A) The Chairman of the Governing Board. B) The Chief Executive Officer (CEO). C) The Director of Human Resources of the supervising Ministry. D) The Legal Adviser to the Parastatal. CORRECT ANSWER B EXPLANATION/REFERENCE Rule 170307 states that the Chief Executive Officer (CEO) of parastatals shall perform the functions of Permanent Secretary for the purpose of addressing disciplinary matters.
QUESTION 10 According to Rule 090203 on Virtual Meetings and Engagements, materials and reference documents required for a meeting must be circulated to participants at least: OPTIONS A) 24 hours before the meeting. B) 12 hours before the meeting. C) 48 hours before the meeting. D) 1 hour before the start of the virtual session. CORRECT ANSWER A EXPLANATION/REFERENCE Rule 090203 requires that materials and reference documents for the meeting shall be approved and circulated to participants at least 24 hours before the meeting.
QUESTION 11 An officer who returns from Sabbatical Leave is mandatory required to work for the Government for a specific period before exiting from the service. This period is: OPTIONS A) Six months. B) Two years. C) Three years. D) One year. CORRECT ANSWER D EXPLANATION/REFERENCE Rule 120224(g) states that upon an officer's return from Sabbatical Leave, he/she must work for Government for a period of one year before exiting from service.
QUESTION 12 When a senior officer becomes a judgment debtor in a court of law, what is the mandatory reporting procedure? OPTIONS A) The officer must report to the Federal Civil Service Commission within 48 hours. B) The Registrar of the Court must report to the officer's Permanent Secretary. C) The officer must apply for leave without pay until the debt is settled. D) The officer must resign his/her appointment forthwith. CORRECT ANSWER B EXPLANATION/REFERENCE Rule 100414(4) states: "It shall be the duty of the Registrars of all courts of competent jurisdiction to report to the appropriate Permanent Secretary/Head of Extra-Ministerial Office that the officer has become a judgment debtor".
QUESTION 13 Under PSR 140108, for the purpose of local running during official assignments, officers shall be granted what percentage of their duty tour allowance? OPTIONS A) 10% B) 20% C) 30% D) 50% CORRECT ANSWER C EXPLANATION/REFERENCE Rule 140108(c) (and 130107c/125c) states that for the purpose of local running, Officers shall be granted 30% of their duty tour allowance in addition to airport taxi at prevailing rates.
QUESTION 14 In the Civil Service Competency Framework, which cluster is specifically concerned with the "efficient, effective and economic use of taxpayers' money"? OPTIONS A) Delivering Results cluster. B) Strategic Cluster – Setting Direction. C) People Cluster – Engaging People. D) Accountability and Ethics Cluster. CORRECT ANSWER A EXPLANATION/REFERENCE The cluster "Delivering Results" includes the competency "Delivering Value for Money," which involves the efficient, effective, and economic use of taxpayers' money.
QUESTION 15 A newly recruited senior officer who fails the compulsory confirmation examination (COMPRO) after how many consecutive attempts shall be required to resign or withdraw from the service? OPTIONS A) Two. B) Three. C) Four. D) Five. CORRECT ANSWER B EXPLANATION/REFERENCE Rule 030104 (and 060203) states that an Officer who fails the examination after three consecutive attempts shall be required to resign or withdraw from the service.
QUESTION 16 For senior officers on Grade Levels 15–17, the minimum number of years that must be spent in a post before being considered eligible for promotion is: OPTIONS A) 2 years. B) 3 years. C) 5 years. D) 4 years. CORRECT ANSWER D EXPLANATION/REFERENCE Rule 020802(c) (and 020701b) specifies that for Grade Levels 15–17, the minimum is 4 years in post.
QUESTION 17 Under the Nigerian Foreign Service Regulations, unconfirmed Foreign Affairs Officers who fail to pass the Foreign Service Academy Course after ________ attempt(s) shall have their appointment terminated. OPTIONS A) One. B) Three. C) Two. D) Four. CORRECT ANSWER C EXPLANATION/REFERENCE Appendix C, Regulation No. 1 (8) (and 141) states that officers who fail to pass the Foreign Service Academy Course after two (2) attempts shall have their appointment terminated.
QUESTION 18 According to Rule 120205, it is the responsibility of every Permanent Secretary to approve the Annual Leave Roster for the coming year not later than: OPTIONS A) 31st December. B) 1st January. C) 30th November. D) 31st January of the leave year. CORRECT ANSWER A EXPLANATION/REFERENCE Rule 120205(b) (and 100204b) stipulates that the Permanent Secretary shall approve the Leave Roster for the coming year not later than the 31st of December.
QUESTION 19 Where a Tribunal of Inquiry makes a recommendation of a disciplinary nature against an officer, the Federal Civil Service Commission (FCSC) shall: OPTIONS A) Implement the recommendation immediately to uphold public interest. B) Not act on such recommendation until it has called upon the affected officer to reply to the allegations. C) Refer the matter to the Head of the Civil Service of the Federation for final vetting. D) Suspend the officer indefinitely pending a second inquiry by the Senior Staff Committee. CORRECT ANSWER B EXPLANATION/REFERENCE Rule 100303 (and 030303) states that the Commission shall not act on such recommendations until it has called upon the affected officer to reply to the allegations within a reasonable time.
QUESTION 20 The Civil Service Code requirement to "set out facts and relevant issues truthfully and correct any errors as soon as possible" falls under which core value? OPTIONS A) Objectivity. B) Integrity. C) Impartiality. D) Honesty. CORRECT ANSWER D EXPLANATION/REFERENCE Under the core value of Honesty, civil servants are required to set out facts truthfully and correct errors promptly.
QUESTION 21 The Inventions and Awards Committee, constituted to investigate and make recommendations on inventions made by officers, must be chaired by: OPTIONS A) A Judicial or Legal Officer. B) The Minister of Science and Technology. C) The Head of the Civil Service of the Federation. D) A Director from the Federal Ministry of Justice. CORRECT ANSWER A EXPLANATION/REFERENCE Rule 150101 (and 140101) stipulates that the Committee shall consist of a Judicial or Legal Officer appointed by the Minister or Head of Government as Chairman.
QUESTION 22 In Chapter 10, Rule 100414(7) states that as long as an officer is in serious financial embarrassment, he/she shall be: OPTIONS A) Summarily dismissed for act unbecoming of a public officer. B) Placed on interdiction until the debt is cleared. C) Disqualified from promotion or acting in a higher appointment. D) Required to undergo a mental health assessment by a medical board. CORRECT ANSWER C EXPLANATION/REFERENCE Rule 100414(7) (and 030414(7)) states: "As long as an Officer is in serious financial embarrassment, he/she shall be disqualified from promotion or acting in a higher appointment".
QUESTION 23 When journeys are specified for air travel under Rule 080204, free transportation facilities for family are limited to: OPTIONS A) The Officer and one spouse only. B) The Officer, one spouse, and four children. C) The Officer and up to two dependents. D) The Officer and all legally recognized children under 18 years. CORRECT ANSWER B EXPLANATION/REFERENCE Rule 080204 (and 110302) provides free transportation for the Officer, one spouse and four children.
QUESTION 24 According to PSR 120214, Casual Leave may only be granted after an officer has: OPTIONS A) Exhausted his/her annual leave. B) Completed at least six months of leave-earning service. C) Obtained a certificate of fitness from an authorized Healthcare Provider. D) Served for a minimum of two years (completed probation). CORRECT ANSWER A EXPLANATION/REFERENCE Rule 120214 (and 100214) states: "Casual leave shall only be granted after an Officer has exhausted his annual leave".
QUESTION 25 The final step in the procedure for amending the Public Service Rules (Chapter 19) is: OPTIONS A) Validation by the National Council on Establishments. B) Presentation of the memorandum by Stakeholders. C) Ratification by the National Assembly. D) Forwarding recommendations to the Federal Executive Council for consideration and ratification. CORRECT ANSWER D EXPLANATION/REFERENCE Chapter 19 (General Appendix E (vi)) states that the final step is "forwarding the recommendations of the National Council on Establishments to the Federal Executive Council for consideration and ratification".`;

const RAW_FR_EXECUTIVE_PREMIUM = String.raw`FR MOCK EXAMS FOR EXECUTIVE PREMIUM 2
________________________________________
QUESTION 1 Under the hierarchical structure of financial responsibility defined in Chapter 1, which specific duty is an Accounting Officer (AO) prohibited from delegating to a subordinate? OPTIONS A. Personal appearance before the Public Accounts Committee to answer audit queries. B. The signing of Departmental Warrants (AIEs) for outstation field offices. C. The day-to-day maintenance of the Ministry's main Vote Book (TF 15). D. The physical verification of stores during a quarterly surprise inspection. CORRECT ANSWER: A EXPLANATION/REFERENCE: FR 112 (e) mandates that the AO must ensure personal appearance before the PAC. While other duties can be delegated, FR 125 and 401 clarify that delegation does not relieve the AO of ultimate responsibility.
QUESTION 2 According to the physical security protocols in Chapter 11, how must the keys to a Ministry’s strong-room be managed to satisfy the "Double Lock" rule? OPTIONS A. Both keys must be held by the Sub-Accounting Officer but kept in separate safes. B. The keys must be held by two different officers to ensure collective responsibility. C. One key is held by the DFA and the other by a representative of the Auditor-General. D. The keys are surrendered to the Internal Audit unit at the close of every business day. CORRECT ANSWER: B EXPLANATION/REFERENCE: FR 1118 and 1108 stipulate that strong-rooms must have at least two locks with keys held by separate officers to prevent unsupervised access.
QUESTION 3 What is the mandatory administrative sanction for a senior officer who directs a payment to be made by cash or cheque without an approved e-payment exemption? OPTIONS A. A surcharge of 25% of the payment value and a formal query. B. Compulsory retirement from the service within 48 hours. C. Removal from the duty schedule and transfer to a non-spending station. D. It is classified as gross misconduct and the officer shall be disciplined accordingly. CORRECT ANSWER: D EXPLANATION/REFERENCE: Financial Regulation 3128 explicitly states that making payments by cash or cheque without e-payment exemption is gross misconduct.
QUESTION 4 A Director is reviewing the bank accounts of a Parastatal. According to FR 701, which set of accounts represents the only three a government establishment is authorised to operate without specific AGF approval? OPTIONS A. Recurrent, Capital, and Personnel Accounts. B. Personnel, Research, and Revenue Accounts. C. Salary, Overhead Cost, and Revenue Accounts. D. Operations, TSA-Sub, and Project Accounts. CORRECT ANSWER: C EXPLANATION/REFERENCE: FR 701 (ii) restricts organisations to operating only the Salary, Overhead Cost, and Revenue Accounts unless additional authority is granted.
QUESTION 5 In the investigation of a financial irregularity, how is a "Surcharge" officially classified in the explanatory notes of Chapter 25? OPTIONS A. It is not a disciplinary measure and can be made at any time. B. It is a criminal penalty that can only be imposed by a court of law. C. It is an administrative fine that expires at the end of the financial year. D. It is a disciplinary sanction that requires a formal Board of Enquiry. CORRECT ANSWER: A EXPLANATION/REFERENCE: The Explanatory Note under Chapter 25 states a surcharge is not a disciplinary measure and can be justified whenever there is culpability, regardless of other proceedings.
QUESTION 6 Under the payroll integrity controls in Chapter 15, what is the mandatory frequency for an Accounting Officer to conduct a manpower audit? OPTIONS A. Annually, before the submission of the next year’s budget. B. Quarterly, to ensure the accuracy of the Personnel Emolument vote. C. At least twice in any financial year. D. Once every two years, witnessed by the Federal Civil Service Commission. CORRECT ANSWER: C EXPLANATION/REFERENCE: FR 1529 requires a manpower audit at least twice a year, with representatives from the OAGF and OAuGF in attendance.
QUESTION 7 What is the regulatory protocol for "Internal Audit Stamps" when the auditor to whom they were issued is re-assigned to another Ministry? OPTIONS A. The stamps are transferred to the successor via a Handing-over Certificate. B. They must be returned to the AGF and shall on no account be re-issued. C. The stamps are destroyed by the Head of Internal Audit in a Board of Survey. D. They are retained by the officer to maintain audit continuity at the new station. CORRECT ANSWER: B EXPLANATION/REFERENCE: FR 1713 (ii) mandates that stamps be returned to the Accountant-General and never re-issued to another officer.
QUESTION 8 An officer on GL 14 is applying for a Correspondence Course advance. If they have served for eighteen months, what is the mandatory requirement for approval? OPTIONS A. Approval must be sought from the Minister of Finance personally. B. The advance must be limited to 50% of the total course fees. C. The officer must have achieved a "Distinction" in their last training. D. They must produce an acceptable surety who will enter into a bond. CORRECT ANSWER: D EXPLANATION/REFERENCE: FR 1415 (g) requires a surety for any officer who has served for less than two years before such an advance is granted.
QUESTION 9 In government accounting, how is "Arrears of Revenue" specifically defined in Chapter 2? OPTIONS A. Revenue uncollected three months after the close of the financial year. B. Revenue that has been written off as uncollectible by the Minister. C. Funds collected by a Revenue Collector but not yet paid into the bank. D. Any revenue that falls below the budgeted estimate in a given month. CORRECT ANSWER: A EXPLANATION/REFERENCE: FR 225 defines Arrears of Revenue as revenues collectable in a year but remaining uncollected three months after year-end.
QUESTION 10 Sub-Accounting Officers (including those in Missions) must submit their monthly accounts (Transcripts) to the Treasury by which mandatory deadline? OPTIONS A. The 7th day of the following month. B. The 14th day of the following month. C. Within 48 hours of the close of the monthly cash book. D. Not later than the last business day of the current month. CORRECT ANSWER: B EXPLANATION/REFERENCE: FR 808 (i) stipulates that monthly accounts must be submitted by the fourteenth day of the following month.
QUESTION 11 Which official is specifically charged by Chapter 19 with ensuring that actual pension deductions reflected in the cash book agree with the sum deducted at the source? OPTIONS A. The Sub-Accounting Officer (Pension Unit). B. The Head of the Personal Emoluments Section. C. The Director of Finance and Accounts. D. The Internal Auditor GL 16. CORRECT ANSWER: C EXPLANATION/REFERENCE: FR 1910 holds the Director of Finance and Accounts responsible for this reconciliation.
QUESTION 12 When is the Board of Survey for Cash and Stamps mandated to conduct its annual examination of the government's liquidity? OPTIONS A. On the first Monday of the second quarter (April). B. Within 14 days of the enactment of the Appropriation Act. C. After the Accountant-General receives the bank statement on January 31st. D. After the close of business on the last business day of the financial year. CORRECT ANSWER: D EXPLANATION/REFERENCE: FR 1801 (i) requires the Board to sit after the close of business on the last day of the year (Dec 31st) or before business starts on the first working day of the new year.
QUESTION 13 Under the operational rules for Imprest, what is the standard limit for obtaining reimbursement for a "Standing Imprest"? OPTIONS A. Once in a quarter, or twice if the need arises. B. Monthly, coinciding with the submission of transcripts. C. Weekly, provided the previous week's vouchers are retired. D. Annually, as part of the end-of-year accounts consolidation. CORRECT ANSWER: A EXPLANATION/REFERENCE: FR 1008 (ii) limits reimbursement to once a quarter, but allows a maximum of twice in a quarter if necessary.
QUESTION 14 To ensure strict expenditure control, what is the mandatory requirement for all instruments of commitment, such as LPOs or Job Orders? OPTIONS A. They must be initialled by the Internal Auditor in green ink. B. They must be embossed with "ENTERED INTO VOTE BOOK." C. They must carry a 'Certificate of No Objection' for amounts above N50,000. D. They must be supported by a certified bank statement from the CBN. CORRECT ANSWER: B EXPLANATION/REFERENCE: FR 421 and 407 require that all such instruments be entered as liabilities and embossed with the impression "ENTERED INTO VOTE BOOK."
QUESTION 15 In a station where banking facilities exist, what is the required crossing for all government cheques issued to the public? OPTIONS A. "Not Negotiable." B. "Payable at Central Bank Only." C. "Account Payee only." D. "Government Revenue - Not for Cash." CORRECT ANSWER: C EXPLANATION/REFERENCE: FR 621 mandates that all cheques to the public must be crossed "Account Payee only."
QUESTION 16 Which legal instrument is used by the Minister of Finance to authorise urgent expenditure from the Contingencies Fund? OPTIONS A. Provisional General Warrant. B. Virement Warrant (V.W.). C. Supplementary General Warrant. D. Supplementary (Contingencies) Warrant (S.C.W.). CORRECT ANSWER: D EXPLANATION/REFERENCE: The index for Warrants (Source 5) and FR 601 (d) identify the Supplementary (Contingencies) Warrant as the authority for such issues.
QUESTION 17 Which department is responsible for providing the secretariat for the standing Losses Committee, which oversees all cases involving loss of cash and vehicles? OPTIONS A. The Inspectorate Department of the Office of the Accountant-General. B. The Administration Department of the affected Ministry. C. The Consolidated Accounts Department. D. The Inspectorate-General of Police. CORRECT ANSWER: A EXPLANATION/REFERENCE: FR 2517 (f) stipulates that the Inspectorate Department of the OAGF provides the secretariat.
QUESTION 18 By which specific date must every Ministry submit the "Annual Return of All Government Strong-rooms and Safes" (TF 123) to the AGF? OPTIONS A. 1st January. B. 31st March. C. 30th June. D. 31st December. CORRECT ANSWER: B EXPLANATION/REFERENCE: FR 1115 requires that the annual return be rendered by 31st March each year.
QUESTION 19 What information is NOT a regulatory requirement to be included in an officer’s Last Pay Certificate (LPC) upon transfer? OPTIONS A. The last pay date of payment of salaries. B. Full details of deductions which have been made. C. The names and bank details of the officer’s next-of-kin. D. The balance of any advance recoverable. CORRECT ANSWER: C EXPLANATION/REFERENCE: FR 1514 (i) and 1418 list pay date, deductions, and advance balances, but next-of-kin details are not specified.
QUESTION 20 According to Chapter 17, what is the maximum timeframe a payment voucher can be held within the Internal Audit unit for pre-payment audit? OPTIONS A. 12 hours. B. 24 hours. C. 7 working days. D. Forty-eight hours. CORRECT ANSWER: D EXPLANATION/REFERENCE: FR 1705 states that under no circumstance shall a voucher be held in Internal Audit for more than forty-eight (48) hours.
QUESTION 21 A public officer fails to give a "satisfactory reply" to an audit query regarding their failure to account for government revenue within 7 days. What is the mandatory sanction? OPTIONS A. Surcharge and handover to EFCC or ICPC. B. Surcharge and demotion by one grade level. C. Serious warning and transfer to another schedule. D. Forfeiture of the next three months' salary. CORRECT ANSWER: A EXPLANATION/REFERENCE: FR 3112 (ii) mandates a surcharge and that the officer be handed over to the EFCC or ICPC.
QUESTION 22 What is the regulatory rule regarding the recovery of a salary advance from the estate of a deceased officer who was not entitled to a gratuity? OPTIONS A. It must be recovered from the officer’s burial allowance. B. The balance is not recoverable and the Government accepts liability. C. The amount is recovered en-bloc from the officer's final month's salary. D. The next-of-kin must provide a bank guarantee for the balance. CORRECT ANSWER: B EXPLANATION/REFERENCE: FR 1417 states that if the deceased is not entitled to a gratuity, the Government accepts liability for the irrecoverable balance.
QUESTION 23 What is the minimum rank required for an officer to be appointed as a signatory to an official government bank account? OPTIONS A. Accountant II (GL 08). B. Higher Executive Officer (GL 08). C. Accountant I (GL 09). D. Senior Accountant (GL 10). CORRECT ANSWER: C EXPLANATION/REFERENCE: FR 707 stipulates that no signatory shall be below the rank of Accountant I (GL 09) or equivalent.
QUESTION 24 According to the 2026 Treasury Circular on accounting policies, all Federal Agencies and Parastatals must align their financial statements with which basis of accounting? OPTIONS A. IPSAS Cash Basis. B. Nigerian Commercial Accounting Standards. C. Modified Accrual Basis. D. IPSAS Accrual Basis. CORRECT ANSWER: D EXPLANATION/REFERENCE: The Treasury Circular (Source 1) directs all Agencies and Parastatals to migrate to IPSAS Accrual immediately.
QUESTION 25 According to Annex 4 of the 2024 World Bank FGIP Mission, which GIFMIS module is verified as operational for "cash planning, warrants, and payments"? OPTIONS A. Cash Management Module. B. Human Resources and Payroll Module. C. Revenue Optimization (RevOP) Module. D. Master Data Management Module. CORRECT ANSWER: A EXPLANATION/REFERENCE: Annex 4 of the World Bank document identifies the Cash Management module as configured and operational for these functions.`;

const RAW_CURRENT_AFFAIRS_EXECUTIVE_PREMIUM = String.raw`CURRENT AFFAIRS MOCK EXAMS FOR EXECUTIVE PREMIUM 2

I have adjusted the questions based on the 50 sources provided, incorporating details on the 2026 FIFA World Cup, FCTA administrative appointments, and latest Nigerian economic reforms.
I have created a high-stakes current affairs quiz for you in the Studio. This new set of 25 questions specifically addresses the recent establishment and operations of the FCT Civil Service Commission, the appointment of new Mandate Secretaries and Permanent Secretaries, the 2026 World Cup's expanded format and logistics, and key highlights from Nigeria's 2026 proposed budget. The correct answers have been aggressively randomised across all options.
Nigeria, FCTA, and Global Current Affairs (GL 15–16)
Question 1: The FCT Civil Service Commission officially commenced formal operations in 2024. On which specific date was the Commission inaugurated following the implementation of the 2018 Establishment Act? A. 13 December 2023 B. 18 March 2024 C. 24 April 2024 D. 10 May 2024 Correct Answer: B Explanation: The FCT Civil Service Commission came into existence on 18 March 2024, marking a historic milestone in the institutional development of the FCT civil service.
Question 2: Under the 2026 Federal Government Proposed Budget, what is the total projected fiscal deficit that Nigeria intends to finance? A. N15.91 trillion B. N33.19 trillion C. N58.47 trillion D. N23.85 trillion Correct Answer: D Explanation: The 2026 budget projects a total expenditure of N58.47 trillion against a revenue of N33.19 trillion, leaving a deficit of N23.85 trillion.
Question 3: In the expanded 48-team format for the 2026 FIFA World Cup™, what is the total number of matches that will be played throughout the tournament? A. 64 matches B. 72 matches C. 96 matches D. 104 matches Correct Answer: D Explanation: The new format increases the total matches from 64 to 104, including 72 group-stage matches and 32 knockout round games.
Question 4: In February 2023, the African Union Assembly officially adopted a revised statute that transitioned which organization into an autonomous health institution of the Union? A. The West African Health Organisation (WAHO) B. The African Medicines Agency (AMA) C. Africa Centres for Disease Control and Prevention (Africa CDC) D. The AU COVID-19 Response Task Force Correct Answer: C Explanation: The Africa CDC became an autonomous health institution with its own judicial personality in February 2023.
Question 5: Nigeria officially launched a centralized digital platform to integrate key agencies and streamline trade on March 27, 2026. What is the name of this platform? A. National Single Window (NSW) B. Trade-Link Nigeria C. Customs Digital Gateway D. Nigeria Revenue Service (NRS) Correct Answer: A Explanation: The National Single Window (NSW) was established to reduce trade clearance times and costs while improving global competitiveness.
Question 6: At its 305th meeting in May 2026, the Nigerian Monetary Policy Committee (MPC) identified which external chokepoint as a major driver of global energy price uncertainty? A. The Suez Canal B. The Panama Canal C. The Strait of Hormuz D. The Bab-el-Mandeb Strait Correct Answer: C Explanation: The MPC noted that the Strait of Hormuz transports 20%–25% of global energy usage and was impacted by a 3-month US-Iran conflict.
Question 7: Regarding the management of satellite towns in the FCT, what administrative change was implemented by the FCTA in May 2014? A. The Satellite Towns Development Department (STDD) was reverted from an Agency to a Department. B. The STDD was granted full autonomy from the FCDA. C. The STDD was merged with the Area Council Services Secretariat. D. The STDD was scrapped and replaced by a private municipal council. Correct Answer: A Explanation: Originally established as an agency in 2004, the STDD was reverted to the status of a department under the FCTA in May 2014.
Question 8: Under the science and technology pillar of the "Compact of the Future of Regional Integration" strategy, ECOWAS aims to establish a "Digital Single Market" by which year? A. 2026 B. 2030 C. 2035 D. 2040 Correct Answer: B Explanation: The 2026 ECOWAS survival strategy envisions the establishment of a Digital Single Market by 2030 to enhance regional connectivity.
Question 9: Following a recent administrative reshuffle in the FCTA, who was appointed as the new Mandate Secretary for the Agriculture and Rural Development Secretariat (ARDS)? A. Mr. Ibrahim Geidam B. Dr. Adedolapo A. Fasawe C. Hon. Abdullahi Suleiman Ango D. Danlami Hayyo Correct Answer: C Explanation: Hon. Abdullahi Suleiman Ango officially assumed office as the Agric Mandate Secretary, swapping positions with Ibrahim Geidam.
Question 10: Which stadium has been officially designated by FIFA to host the Final match of the 2026 World Cup on 19 July 2026? A. Estadio Azteca (Mexico City) B. AT&T Stadium (Dallas) C. MetLife Stadium (New York New Jersey) D. SoFi Stadium (Los Angeles) Correct Answer: C Explanation: MetLife Stadium in East Rutherford, New Jersey, is the official venue for the 2026 World Cup Final.
Question 11: Guided by the Ezulwini Consensus and the Sirte Declaration, the African Union has renewed its demand for how many permanent seats on the UN Security Council? A. One permanent seat with rotating veto power. B. At least two permanent seats with full rights, including veto power. C. Three permanent seats with no veto power. D. Five permanent seats representing the five AU regions. Correct Answer: B Explanation: The AU demands at least two permanent seats and five non-permanent seats to reflect current geopolitical realities.
Question 12: According to the FCT Civil Service Commission (Establishment) Act 2018, which official is designated as the "Chief Accounting Officer" of the Commission? A. The FCT Minister B. The Secretary to the Commission C. The Chairman of the Commission D. The FCT Head of Service Correct Answer: B Explanation: The Act specifies that the Secretary to the Commission, who must be a senior officer not below the rank of Director, serves as the Chief Accounting Officer.
Question 13: In the 2026 Nigerian Federal Government Proposed Budget, what is the projected daily oil production volume used as a core assumption? A. 1.60 million bpd B. 1.84 million bpd C. 2.05 million bpd D. 2.25 million bpd Correct Answer: B Explanation: The 2026 fiscal framework assumes a daily oil production of 1.84 million barrels.
Question 14: On which date did the Financial Action Task Force (FATF) officially remove Nigeria from its "grey list" of jurisdictions under increased monitoring? A. October 24, 2025 B. March 27, 2026 C. May 18, 2026 D. January 1, 2026 Correct Answer: A Explanation: Nigeria was removed from the FATF grey list on October 24, 2025, a move expected to reduce country risk premia.
Question 15: According to the UNESCO List of World Heritage Sites, how many recognized cultural or natural sites are currently located in Nigeria? A. Zero sites B. One site C. Two sites D. Five sites Correct Answer: C Explanation: Nigeria has two recognized World Heritage Sites: Sukur Cultural Landscape and Osun-Osogbo Sacred Grove.
Question 16: The Federal Civil Service Commission (FCSC) announced that it will adopt Computer-Based Testing (CBT) for all its promotion exams starting with which year’s exercise? A. 2023 B. 2024 C. 2025 D. 2026 Correct Answer: C Explanation: The FCSC will use CBT for all promotion exams starting from the 2025 exercise to ensure transparency and accountability.
Question 17: Out of the 48 qualified teams for the 2026 World Cup, how many will have their Team Base Camp (TBC) Training Sites located within the United States? A. 48 teams B. 39 teams C. 16 teams D. 11 teams Correct Answer: B Explanation: FIFA confirmed that 39 teams will be based in the US, seven in Mexico, and two in Canada.
Question 18: The "Grand Inga Dam Project," an AU Agenda 2063 flagship project designed to generate 43,200 MW of power, is located on which river? A. Nile River B. Congo River C. Zambezi River D. Niger River Correct Answer: B Explanation: The Grand Inga Dam is located in the Democratic Republic of Congo on the Congo River.
Question 19: President Bola Tinubu recently approved a significant administrative reform for the FCT, authorizing the appointment of how many Permanent Secretaries for the FCTA? A. One Permanent Secretary B. Five Permanent Secretaries C. Eight Permanent Secretaries D. Ten Permanent Secretaries Correct Answer: D Explanation: President Tinubu approved the appointment of FCT's first Head of Service and 10 Permanent Secretaries to head the secretariats.
Question 20: Ogun State's 13th Bar and Bench Forum public lecture in May 2026 focused on which specific judiciary reform theme? A. Judicial Independence and Military Intervention B. Land Use Act and E-Titling C. AI, E-Affidavits, and Virtual Hearings D. Maritime Law and Port Digitalization Correct Answer: C Explanation: The forum focused on the prospects and challenges of a digitalized judiciary including AI and E-Affidavits.
Question 21: To address rising criminal activities such as kidnapping, the FCTA reactivated which joint security task force in May 2026? A. Operation Clean Abuja B. Operation FCT Sentinel C. Operation Sweep Abuja D. Task Force Unity Correct Answer: C Explanation: "Operation Sweep Abuja" was reactivated on May 15, 2026, to curb kidnapping and other crimes.
Question 22: Under the rules for the 2026 World Cup group stage, how many teams from each group qualify for the knockout stage automatically? A. The top team only. B. The top three teams. C. All four teams. D. The top two teams. Correct Answer: D Explanation: The top two teams from each of the 12 groups qualify automatically, along with the eight best third-place teams.
Question 23: Which FCTA Mandate Secretary is specifically responsible for "Economic Planning, Revenue Generation, and PPP"? A. Arch. Uboku Tom Nyah B. Barrister Chinedum Elechi C. Barrister Salman Dako D. Bitrus L. Garki Correct Answer: B Explanation: Barrister Chinedum Elechi was appointed as the Secretary for Economic Planning, Revenue Generation, and PPP.
Question 24: In 2023, the African Union achieved a major milestone in global governance by being admitted as a full member of which international organization? A. OECD B. BRICS C. G7 D. G20 Correct Answer: D Explanation: The African Union was officially admitted as a full member of the G20, enhancing its role in global decision-making.
Question 25: Morocco officially rejoined the African Union as a new Member State in which year, after leaving its predecessor (OAU) in 1984? A. 2002 B. 2011 C. 2015 D. 2017 Correct Answer: D Explanation: The AU Assembly decided on 30 January 2017 to admit Morocco as a new Member State.`;

const RAW_MEDICAL_OFFICERS_EXECUTIVE_PREMIUM = String.raw`MEDICAL OFFICERS’ MOCK EXAMS FOR EXECUTIVE PREMIUM 2

1. QUESTION: Under the CanMEDS 2015 Physician Competency Framework, which role is specifically defined by a physician's ability to evaluate the integrity and applicability of health-related research and apply it to their clinical practice? OPTIONS: A) Medical Expert B) Scholar C) Professional D) Health Advocate CORRECT ANSWER: B EXPLANATION/REFERENCE: The Scholar role involves a lifelong commitment to excellence through continuous learning and the ability to critically evaluate the reliability and applicability of health-related literature to integrate evidence into practice.
2. QUESTION: In the context of the 2024 Nigeria Essential Medicines List (NEML), what is the primary stewardship objective of the "Reserve" group within the AWaRe categorization? OPTIONS: A) To ensure these medicines are widely available at the Primary Health Care level. B) To list medicines that are used only as second-choice empiric treatment options. C) To preserve the effectiveness of antibiotics for treatment of confirmed or suspected infections due to multi-drug-resistant organisms. D) To identify medicines that should be sold exclusively by patent and proprietary medicine vendors. CORRECT ANSWER: C EXPLANATION/REFERENCE: The Reserve group includes antibiotics that should be treated as "last resort" options and reserved for multi-drug-resistant organisms to preserve their effectiveness.
3. QUESTION: According to the WHO Global Competency Framework for Universal Health Coverage, which domain encompasses the competency "Works within the limits of competence and scope of practice"? OPTIONS: A) Decision-making B) People-centredness C) Evidence-informed practice D) Personal conduct CORRECT ANSWER: D EXPLANATION/REFERENCE: Domain VI, Personal conduct, includes competencies related to self-governed behaviours, such as working within the limits of one’s own competence and scope of practice.
4. QUESTION: A patient at 32 weeks gestation presents with sudden, painless, bright red vaginal bleeding. As a Consultant, you must ensure your team follows the correct protocol. Which action is strictly proscribed? OPTIONS: A) Performing an abdominal ultrasound to locate the placenta. B) Monitoring fetal heart beats and maternal pulse. C) Performing a digital vaginal examination. D) Administering a hydro-electrolyte resuscitation if shock is present. CORRECT ANSWER: C EXPLANATION/REFERENCE: In cases of suspected placenta praevia (painless bright red bleeding), digital vaginal examination is strictly proscribed as it can trigger massive, life-threatening haemorrhage.
5. QUESTION: Within the framework of Competency-Based Medical Education (CBME), what is the primary "driving force" for the curriculum? OPTIONS: A) Content and knowledge acquisition B) The needs of the teaching institution C) Desired outcomes and performance D) The clinical expertise of the faculty members CORRECT ANSWER: C EXPLANATION/REFERENCE: CBME is an outcomes-based approach where decisions about the curriculum are driven by the specific outcomes or abilities learners should display by the end of training.
6. QUESTION: For a patient presenting with Eclampsia in a Nigerian tertiary hospital, what is the recommended total loading dose of Magnesium Sulphate according to the EmONC clinical practice guidelines? OPTIONS: A) 4g IV bolus followed by 4g IM every 4 hours. B) 10g IM in each buttock (Total 20g). C) 4g direct IV injection in 5 mins + 5g deep IM in each buttock (Total 14g). D) 2g IV over 20 minutes with continuous monitoring. CORRECT ANSWER: C EXPLANATION/REFERENCE: The recommended anticonvulsant loading dose is 4g direct IV injection in 5 mins plus 5g deep IM in each buttock, for a total of 14g.
7. QUESTION: On the Dreyfus model of skill acquisition, how is a physician at the "Proficient" stage distinguished from one at the "Competent" stage? OPTIONS: A) They rely entirely on rigid rules and have no situational perception. B) They see situations holistically rather than in terms of isolated aspects and can perceive deviations from normal patterns. C) They no longer rely on any guidelines and have an intuitive grasp based on tacit understanding. D) They use standardised and routinised procedures to cope with "crowdedness." CORRECT ANSWER: B EXPLANATION/REFERENCE: The Proficient learner sees situations holistically, perceives what is most important, and identifies deviations, whereas the Competent learner still relies more on deliberate analytical planning.
8. QUESTION: In a clinical governance "Audit" process, what is the fundamental purpose of monitoring clinical practice? OPTIONS: A) To identify and punish underperforming staff members. B) To ensure deficiencies in relation to set standards of care are remedied. C) To justify a request for increased departmental funding. D) To gather data solely for international research publications. CORRECT ANSWER: B EXPLANATION/REFERENCE: The aim of the audit process is to ensure clinical practice is continuously monitored and deficiencies relative to set standards are remedied.
9. QUESTION: A medical officer is participating in a "mini-Clinical Evaluation Exercise" (mini-CEX). What is a unique advantage of this formative assessment tool in the workplace? OPTIONS: A) It allows for a high-stakes summative pass/fail decision in a single 15-minute encounter. B) It requires no faculty involvement and is entirely self-assessed. C) It involves direct observation of an authentic patient encounter followed by structured feedback. D) It is restricted to surgical procedures performed in the operating theatre. CORRECT ANSWER: C EXPLANATION/REFERENCE: The mini-CEX requires a faculty member to observe a trainee during an authentic workplace-based patient encounter, followed by immediate feedback.
10. QUESTION: According to the National Postgraduate Medical College of Nigeria (NPMCN) curriculum, "Community Diagnosis" is best defined as: OPTIONS: A) A list of all patients treated in a community clinic. B) A quantitative and qualitative description of the health of citizens and factors influencing their health. C) The process of referring a community member to a tertiary hospital. D) A demographic survey focused only on average family size. CORRECT ANSWER: B EXPLANATION/REFERENCE: Community Diagnosis is a description of the health of citizens and factors influencing it, used to identify problems and propose improvements.
11. QUESTION: In the Nigerian Public Service referral system, what is the term used for the mechanism by which a reference facility directs a patient back to the referring ward for follow-up? OPTIONS: A) Interdiction B) Evacuation C) Feedback/Counter-referral D) Formal Discharge CORRECT ANSWER: C EXPLANATION/REFERENCE: Counter-referral or Feedback is the mechanism that defines the patient pathway back from a specialist facility to the referring level for continued care.
12. QUESTION: As a Consultant, you are managing a departmental project using "Critical Path Method" (CPM). If an activity on the critical path is delayed, what is the immediate consequence? OPTIONS: A) The project cost will decrease proportionately. B) The entire project will be delayed. C) Only the "rest stations" of the project will be affected. D) The project will automatically switch to a "Strategic Plan." CORRECT ANSWER: B EXPLANATION/REFERENCE: The critical path is the longest path of a network; any delay to an activity along this path affects the completion date of the entire project.
13. QUESTION: According to the 2024 Nigeria Essential Medicines List, which medicine is categorized as an "Adjuvant" (complementary list) for adults? OPTIONS: A) Paracetamol B) Amoxicillin C) Dexamethasone D) Magnesium Trisilicate CORRECT ANSWER: C EXPLANATION/REFERENCE: Dexamethasone is listed under 7.2 Adjuvants in the Complementary List of the Nigeria Essential Medicines List.
14. QUESTION: In the context of clinical governance, the mnemonic "CARE" identifies the four pillars most relevant to a doctor’s daily duties. What does the "E" represent? OPTIONS: A) Ethics B) Efficiency C) Education and Training D) Evaluation CORRECT ANSWER: C EXPLANATION/REFERENCE: The mnemonic CARE stands for Clinical Effectiveness, Audit, Risk Management, and Education & Training.
15. QUESTION: When a senior doctor exercises "Staff Authority" within a hospital hierarchy, how is this authority characterized? OPTIONS: A) The right to issue direct orders to all hospital administrators. B) The right to advise, recommend, and counsel in their area of expertise. C) The formal power to manage the facility's budget and equity. D) The legitimate right to hire and fire junior medical officers. CORRECT ANSWER: B EXPLANATION/REFERENCE: Staff authority is not "real" authority in the sense of ordering; the manager advises and recommends in their area of expertise and is responsible for the quality of that advice.
16. QUESTION: According to the NPMCN curriculum, which of the following is a core competency expected at the end of junior residency training? OPTIONS: A) Ability to function as a Medical Officer of Health or senior registrar. B) Focus exclusively on individual clinical care without community involvement. C) Performing complex surgeries without any supervision. D) Making decisions based solely on personal intuition without evidence. CORRECT ANSWER: A EXPLANATION/REFERENCE: Specific objectives for junior residency include the ability to function as a Medical Officer of Health or a senior registrar.
17. QUESTION: In Emergency Obstetric Care, what is the recommended treatment for uncomplicated malaria in the FIRST trimester (less than 16 weeks) of pregnancy? OPTIONS: A) Artemether-Lumefantrine (ACT) only. B) High-dose Chloroquine. C) Quinine or Artesunate. D) Dexamethasone with Paracetamol. CORRECT ANSWER: C EXPLANATION/REFERENCE: Management of uncomplicated malaria in the first trimester (<16 weeks) requires Quinine or Artesunate according to national protocols.
18. QUESTION: What is the primary goal of "Situation Analysis" in the health planning cycle? OPTIONS: A) To finalize the budget before identifying any problems. B) To determine common health problems, affected population groups, and identify obstacles. C) To assign specific administrative queries to junior staff. D) To evaluate the success of a program five years after its completion. CORRECT ANSWER: B EXPLANATION/REFERENCE: Situation analysis involves determining common health problems, affected populations, and identifying obstacles and constraints to progress.
19. QUESTION: Within "Management by Objectives" (MBO), how are plans of action typically formulated? OPTIONS: A) The Federal Ministry of Health sets all goals without local input. B) Objectives are set for different units and subunits, each of which prepares its own plan of action. C) Plans are only developed after a major medical error occurs. D) Objectives are defined solely by the patient’s family. CORRECT ANSWER: B EXPLANATION/REFERENCE: MBO involves setting objectives for different units and subunits, each of which then prepares its own plan of action, usually on a short-term basis.
20. QUESTION: In a "MultiSource Feedback" (MSF) or 360-degree assessment, who provides performance data for the individual trainee? OPTIONS: A) Only the most senior Consultant in the department. B) A range of stakeholders, including senior consultants, junior specialists, nurses, and allied health professionals. C) Only the trainee through self-reflection. D) External auditors from the Ministry of Finance. CORRECT ANSWER: B EXPLANATION/REFERENCE: MSF represents a systematic collection of performance data from a number of stakeholders who observe the trainee's routine performance.
21. QUESTION: In clinical governance, the "Risk Management" pillar promotes which type of culture when mistakes occur? OPTIONS: A) A culture of strict disciplinary action and public shaming. B) A "blame-free" culture where staff feel safe admitting mistakes to learn and share. C) A culture of confidentiality where errors are hidden from the public involvement. D) A culture where clinical effectiveness is sacrificed for staff retention. CORRECT ANSWER: B EXPLANATION/REFERENCE: Risk Management involves robust systems where clinical staff feel safe admitting mistakes and can learn from them in a blame-free environment.
22. QUESTION: What is the purpose of "Blueprinting" in the development of an Observed Structured Clinical Examination (OSCE)? OPTIONS: A) To determine the hospital's architectural layout for the exam. B) To ensure the examination content is formally DETERMINED and mapped to the required competencies and curriculum. C) To identify which students should be exempted from the exam. D) To calculate the financial cost of simulated patients. CORRECT ANSWER: B EXPLANATION/REFERENCE: Blueprinting is the formal process of determining examination content to ensure it aligns with the curriculum and competencies being assessed.
23. QUESTION: According to ACGME Milestones, how should a program judge a resident's or fellow's progress? OPTIONS: A) In relation to their peers' performance in the same year. B) Based on their actual level of performance relative to descriptive criteria, regardless of their post-graduate year. C) Based solely on the results of their most recent high-stakes medical knowledge test. D) By the total number of hours they have spent in the hospital. CORRECT ANSWER: B EXPLANATION/REFERENCE: Milestones are criterion-based and "agnostic" to the actual PGY of the learner, meaning they should be judged on their actual level of performance as described.
24. QUESTION: In Organizational Development (OD), what does the "IPO" framework stand for? OPTIONS: A) Institutional Policy Overview B) Input-Process-Output C) Internal Professional Organization D) Integrated Patient Outcomes CORRECT ANSWER: B EXPLANATION/REFERENCE: IPO models define clear inputs, change processes, and outputs (such as performance or patient experience) within an organization.
25. QUESTION: A "Strategic Plan" in the Nigerian health system is best distinguished from an "Operational Plan" by which characteristic? OPTIONS: A) Strategic plans only cover 6 months; operational plans cover 10 years. B) Strategic plans are long-range and organization-wide; operational plans are detailed action plans for immediate effect. C) Strategic plans are for junior staff; operational plans are for top management. D) There is no distinction; the terms are used interchangeably. CORRECT ANSWER: B EXPLANATION/REFERENCE: Strategic planning involves a broad, long-term vision (10+ years), while operational planning relates to new systems or procedures with immediate effect.`;

const RAW_MEDICAL_LAB_SCIENCE_EXECUTIVE_PREMIUM = String.raw`MEDICAL LABORATORY SCIENCE OFFICERS’ MOCK EXAMS EXECUTIVE PREMIUM 2
QUESTION 1 If a laboratory officer splashes blood in their eyes, the immediate first-aid action is: A. Apply a 10% bleach solution to the eyes B. Report to the IDSR committee before taking action C. Rinse the eyes immediately with water D. Rub the eyes vigorously with a dry towel CORRECT ANSWER: C EXPLANATION/REFERENCE: Immediate rinsing with water is the standard protocol for ocular exposure.
QUESTION 2 The "Material Safety Data Sheet" (MSDS/SDS) provides: A. Information on how to get a promotion to GL 16 B. Essential safety information and manufacturer contact details for chemicals C. A list of all laboratory staff and their home addresses D. The daily menu for the hospital cafeteria CORRECT ANSWER: B EXPLANATION/REFERENCE: MSDS are legal requirements containing vital chemical safety data.
QUESTION 3 In leadership, "Conflict Management" primarily seeks to: A. Punish staff who disagree with the senior management B. Resolve disagreements in ways that benefit the group or satisfy individuals C. Force 100% agreement on every topic D. Ensure the lab manager’s personal agenda is always followed CORRECT ANSWER: B EXPLANATION/REFERENCE: Conflict management resolves differences productively for the team.
QUESTION 4 What is the purpose of the "RACE" acronym in laboratory safety? A. To encourage staff to run quickly during breaks B. To provide a sequence of actions during a fire (Rescue, Alarm, Confine, Extinguish) C. To rank the speed of different automated analysers D. To track the ethnic diversity of the workforce CORRECT ANSWER: B EXPLANATION/REFERENCE: RACE is the standard protocol for fire emergencies.
QUESTION 5  A senior manager identifies "Supportive Supervision" as: A. Checking only the errors made by the staff B. Providing guidance, mentoring, and two-way communication to improve performance C. Paying staff to support the manager’s political campaign D. Watching staff via hidden cameras without their knowledge CORRECT ANSWER: B EXPLANATION/REFERENCE: Supportive supervision focuses on performance improvement through mentoring.
QUESTION 6   A senior laboratory scientist (GL 14-16) must ensure "Traceability" in the lab. This is: A. The ability to trace the patient's phone calls B. The property of a result whereby it can be related to a reference through a documented chain C. Tracking the scientist’s distance walked during a shift D. Marking every test tube with a permanent marker CORRECT ANSWER: B EXPLANATION/REFERENCE: Traceability ensures results are linked to standards and verified processes.
QUESTION 7 In HRM, "Criterion-based Performance Appraisal" measures: A. How well the staff likes the manager B. Employee performance against specific, pre-set standards and qualifications C. The number of days a scientist was sick D. The scientist's ability to speak a foreign language CORRECT ANSWER: B EXPLANATION/REFERENCE: These appraisals use pre-set criteria to measure job performance objectively.
QUESTION 8 When a laboratory analyst is "Impartial," it means: A. They only perform the easy parts of the test B. They are unbiased and do not allow conflicts of interest to influence results C. They work part-time in two different laboratories D. They only give results to patients they personally know CORRECT ANSWER: B EXPLANATION/REFERENCE: Impartiality is a core requirement for diagnostic integrity in ISO 15189.
QUESTION 9 What is the primary clinical benefit of automated molecular diagnostics during public health crises? A. They require no clean water or reagents B. They allow for rapid, high-throughput processing of thousands of samples C. They can be operated by patients at home D. They produce results that are always 100% negative CORRECT ANSWER: B EXPLANATION/REFERENCE: High-throughput systems are crucial for managing large sample volumes during crises.
QUESTION 10 Which leadership style is most associated with quality of care measures in healthcare settings? A. Authoritarian/Punitive B. Laissez-faire (ignoring the staff) C. Transformational/Clinical Leadership D. Purely administrative/Secretarial CORRECT ANSWER: C EXPLANATION/REFERENCE: Clinical leadership styles are positively correlated with quality outcomes.
QUESTION 11 In safety, "Engineering Controls" include: A. Writing a new policy on handwashing B. Physical devices like biosafety cabinets and sharps containers C. Fining staff for being late D. Buying a new car for the laboratory director CORRECT ANSWER: B EXPLANATION/REFERENCE: Engineering controls are physical barriers or devices that isolate hazards.
QUESTION 12 Continuous Professional Development (CPD) is mandatory for: A. Only the junior interns B. Every Medical Laboratory Scientist for annual licensure by MLSCN C. staff who have not yet attained a PhD D. Staff who want to become hospital Chief Security Officers CORRECT ANSWER: B EXPLANATION/REFERENCE: CPD is a requirement for maintaining current practice and licensure.
QUESTION 13 What is the role of a "Laboratory Focal Person" in the IDSR framework? A. To take photos of all the scientists B. To coordinate lab activities and serve as a link between lab and surveillance units C. To focus the microscope for the junior staff D. To manage the hospital's central electricity focal point CORRECT ANSWER: B EXPLANATION/REFERENCE: The focal person ensures the integration of laboratory data into disease surveillance.
QUESTION 14 A "Criterion-based Job Description" is essential for GL 14-16 supervisors to: A. Justify hiring relatives B. Provide a clear basis for recruitment and performance evaluation C. Record the personal hobbies of the staff D. Avoid paying overtime CORRECT ANSWER: B EXPLANATION/REFERENCE: These descriptions set the standard for qualifications and measuring responsibilities.
QUESTION 15 When comparing instruments, "Overall Imprecision" is best described by: A. The Mean B. The Standard Deviation or Coefficient of Variation (CV) C. The total cost of the analyser D. The colour of the analyser's display screen CORRECT ANSWER: B EXPLANATION/REFERENCE: Imprecision is quantified by statistics like SD and CV, showing the spread of data.
QUESTION 16 When evaluating procurement options for a high-volume chemistry department, what is the most fiscally responsible metric for a senior manager to use? A. Total box price to lower initial acquisition cost B. The price per mL of control material or reagent C. The number of vials included in a standard shipping carton D. The presence of a free desktop computer with the analyser CORRECT ANSWER: B EXPLANATION/REFERENCE: Box pricing is misleading because volumes vary; administrators should request quotes on a per mL basis to determine true value.
QUESTION 17 In a National Public Health Laboratory Network (NPHLN), what is the primary role of the Directorate of National Public Health Laboratories (NPHL)? A. To provide daily phlebotomy services to the local general public B. To manage all clinical pharmacies within the state hospital system C. To provide national leadership and strategic direction for the lab network D. To replace the Director of Medical Services in administrative duties CORRECT ANSWER: C EXPLANATION/REFERENCE: The NPHL Directorate is responsible for providing leadership, strategic direction, and coordination across the lab network.
QUESTION 18  A GL 16 Officer implementing a Pay-for-Performance (P4P) scheme should define it as: A. A fixed annual bonus regardless of individual metrics B. A system providing financial incentives based on reaching pre-set targets C. A method of reducing salaries during fiscal shortages D. A commission-based system for phlebotomists only CORRECT ANSWER: B EXPLANATION/REFERENCE: P4P is a value-based system that provides financial incentives based on the attainment of pre-set targets and best practices.
QUESTION 19 According to national guidelines for laboratory networking, initial efforts for data reporting should focus on: A. Rare genetic mutations and metabolic screenings B. Chronic lifestyle diseases like hypertension C. Priority epidemic-prone diseases under the IDSR framework D. Routine health fair screenings for cosmetic procedures CORRECT ANSWER: C EXPLANATION/REFERENCE: National networks should prioritise providing data for priority epidemic-prone diseases like cholera, meningitis, and plague.
QUESTION 20 What is the recommended administrative level for the Director of a National Public Health Laboratory in Nigeria? A. Level of Chief Medical Laboratory Technician B. Level of Deputy Director of Medical Services or equivalent C. Subordinate to the hospital's Chief Accountant D. A rotational position for junior scientific officers CORRECT ANSWER: B EXPLANATION/REFERENCE: Guidelines recommend that the Director of the NPHL should be at the level of Deputy Director of Medical Services and report to the Director of Medical Services.
QUESTION 21 When developing "Business Continuity and Contingency Plans," which strategy ensures service during a local disaster? A. Concentrating all equipment in a single high-security room B. Standardising tests so workloads can be moved to another site C. Using only manual techniques to avoid power reliance D. Storing all patient data on a single local external hard drive CORRECT ANSWER: B EXPLANATION/REFERENCE: Standardisation across sites allows for common workloads to be performed from more than one location during a disaster.
QUESTION 22  A senior manager identifies a "skill-based" performance problem in a scientist. What is the preferred corrective action? A. Immediate dismissal to protect the facility's reputation B. Transferring the scientist to the maintenance department C. Supportive supervision, mentoring, and additional training D. Reducing the scientist’s salary step by two levels CORRECT ANSWER: C EXPLANATION/REFERENCE: Skill-based issues are best addressed through supportive supervision, training, and improved communication rather than purely punitive measures.
QUESTION 23 What is the primary benefit of middleware in an automated molecular diagnostic laboratory? A. It eliminates the need for any internal quality control B. It provides system interoperability and automated quality decision assistance C. It serves as the physical bench for the PCR master mix preparation D. It replaces the Laboratory Information System (LIS) for billing purposes CORRECT ANSWER: B EXPLANATION/REFERENCE: Middleware facilitates interoperability between instruments and LIS and supports automated quality decision assistance.
QUESTION 24 Under the IDSR framework, how often should reports reach the national level from network laboratories? A. Every 24 hours via SMS B. Monthly, arriving by the 10th day of the following month C. Quarterly, depending on reagent availability D. Only when an outbreak exceeds 500 cases CORRECT ANSWER: B EXPLANATION/REFERENCE: Reports from laboratories in the national network should arrive at the national level by the 10th day of the following month.
QUESTION 25 Criterion-based job descriptions are used by senior management primarily to: A. Limit the legal rights of employees during strikes B. Define standards against which qualifications and performance are measured C. Justify the hire of personnel without science backgrounds D. Record the personal political affiliations of the staff CORRECT ANSWER: B EXPLANATION/REFERENCE: Criterion-based descriptions set the standards for measuring if candidates have the skills to perform specific responsibilities.`;

const RAW_EDUCATION_EXECUTIVE_PREMIUM = String.raw`EDUCATION OFFICERS’ MOCK EXAM FOR EXECUTIVE PREMIUM 2

QUESTION 1 Which approach to educational planning is defined as a management technique that views education as an investment in human beings and requires a systematic comparison of the magnitude of costs and benefits to determine profitability?,. A. The Manpower Requirement Approach. B. The Social Demand Approach. C. The Cost-Benefit Analysis Approach. D. The Efficiency-Output Model. CORRECT ANSWER: C EXPLANATION/REFERENCE: The cost-benefit analysis, also referred to as the rate-of-return approach, involves a careful evaluation of alternatives to determine which yields the most benefit for the least cost,.
QUESTION 2 According to the National Policy on Education (NPE), Quality Assurance Agencies at the Federal and State levels are mandated to operate as:,. A. Ad-hoc ministerial committees under the direct control of the Ministry of Finance. B. Private-sector consortia contracted for a five-year non-renewable term. C. Autonomous bodies supervised by the relevant Minister or Commissioner for Education,. D. Sub-divisions of the Teachers Registration Council of Nigeria (TRCN). CORRECT ANSWER: C EXPLANATION/REFERENCE: The NPE stipulates that Quality Assurance Agencies shall be autonomous bodies supervised by the Minister or Commissioner for Education to ensure standards are maintained below the tertiary level,,.
QUESTION 3 In the Hilda Taba model of curriculum development, which of the following is identified as the first step in the modified cyclic process?. A. Formulation of objective. B. Selection of content. C. Selection of learning experiences. D. Diagnosis of need (Needs Assessment). CORRECT ANSWER: D EXPLANATION/REFERENCE: Taba's modified model emphasizes the importance of diagnosing needs before formulating objectives, as these identified needs form the basis for the entire design.
QUESTION 4 Under the Teachers Code of Conduct, the unethical practice of using deception or misinformation to divert clients or learners away from one’s professional colleagues is defined as:,. A. Touting,. B. Plagiarism. C. Defamation. D. Solicitation. CORRECT ANSWER: A EXPLANATION/REFERENCE: Chapter Three, Section 21 of the Code explicitly defines "Touting" as the use of dubious or unethical means to take away clients or learners from colleagues.
QUESTION 5 A Senior Education Officer (GL 16) evaluating an assessment finds that it requires students to build a structure or pattern from diverse elements to create a new meaning or whole. This corresponds to which level of Bloom’s Taxonomy?,,. A. Analysis,. B. Synthesis,. C. Application,. D. Evaluation,. CORRECT ANSWER: B EXPLANATION/REFERENCE: Synthesis involves putting parts together to form a distinct whole, such as writing a composition or designing a new program,.
QUESTION 6 Which stage of knowledge acquisition along the low-to-high continuum is characterized by "reflection-in-action" and the ability to test new forms of understanding when familiar ways of thinking fail?. A. Introductory Knowledge Acquisition. B. Advanced Knowledge Acquisition. C. Expert Knowledge Acquisition. D. Mastery Knowledge Acquisition. CORRECT ANSWER: C EXPLANATION/REFERENCE: Expert knowledge acquisition involves developing and testing new forms of action for ill-defined, complex problems through reflection-in-action.
QUESTION 7 According to the 2025 Spotlight Report, which factor is a primary systemic cause of school dropout and absenteeism for girls in rural Nigerian schools?,. A. Excessive focus on the "Almajiri" system in the North West. B. The transition from mother-tongue instruction to English in Primary 4. C. Inadequate sanitation and menstrual hygiene facilities. D. High registration fees for the Basic Education Certificate Examination (BECE). CORRECT ANSWER: C EXPLANATION/REFERENCE: The lack of basic facilities, particularly sanitation and menstrual hygiene, disproportionately affects girls' attendance and leads to increased dropout rates.
QUESTION 8 The National Teacher Policy (NTP) prescribes that the minimum teaching qualification for an individual to practice at the Basic Education level in Nigeria shall be:,,. A. The Nigeria Certificate in Education (NCE),. B. A Bachelor of Education (B.Ed.) degree,. C. A Post-Graduate Diploma in Education (PGDE). D. A Master’s degree in a specialized subject area. CORRECT ANSWER: A EXPLANATION/REFERENCE: Both the NTP and NPE prescribe the NCE as the national minimum qualification for teachers at the basic education level,.
QUESTION 9 In educational administration, the "POSDCORB" function of Coordination is best described as:,. A. The grouping of activities into inter-related units for specialized instruction. B. The process of combinations that combines the efforts of many parts of the work into an effective operating unity,. C. The continuous task of making decisions and embodied in specific and general orders. D. Motivating and influencing people toward organizational objectives. CORRECT ANSWER: B EXPLANATION/REFERENCE: Coordination involves inter-relating the various parts of the school's work to ensure an operating unity,.
QUESTION 10 Under the Flipped Classroom model, the concept of "Intentional Content" (the third pillar) implies that:,. A. Teachers use only standardized digital videos created by the Federal Ministry of Education. B. Content is delivered exclusively through mother-tongue instruction for the first four years. C. Content is integrated with objectives to develop thinking skills rather than just rote mastery. D. All instructional materials are restricted to vocational enterprise subjects. CORRECT ANSWER: C EXPLANATION/REFERENCE: Intentional content means teachers prioritize instructional materials that foster various thinking skills and conceptual understanding over simple information recall,.
QUESTION 11 The National Policy on Education stipulates that the mandated teacher-pupil ratio in Special Schools (for learners with special needs) shall be:,. A. 1:5. B. 1:10,. C. 1:15. D. 1:20. CORRECT ANSWER: B EXPLANATION/REFERENCE: Section 7, Paragraph 123(c) of the NPE explicitly states that the teacher-pupil ratio in special schools shall be 1:10,.
QUESTION 12 Which planning approach examines the size of the relevant age group to provide education as a social service driven by the aggregate demand of the populace?,. A. Manpower Requirement Approach. B. Cost-Benefit Approach. C. Social Demand Approach. D. Rationalist-Comprehensive Approach. CORRECT ANSWER: C EXPLANATION/REFERENCE: The social demand approach treats education as a right and plans for infrastructure based on the aggregate demand of the relevant age groups.
QUESTION 13 In the Classroom Action Research (CAR) model, which stage is defined as a central decision-making mechanism that drives adaptation and evidence-based learning?. A. Planning. B. Action. C. Observation. D. Reflection. CORRECT ANSWER: D EXPLANATION/REFERENCE: Reflection is not merely a concluding step but a central mechanism for adaptation and empirical grounding in the CAR cycle.
QUESTION 14 Nigeria’s Climate Change Act 2021 requires the educational sector to:. A. Integrate climate change education into the school curricula and establish a National Council on Climate Change. B. Limit all secondary school practicals to carbon-neutral solar energy projects only. C. Eliminate the teaching of agriculture to prioritize green technology. D. Require "Category A" teachers to hold an additional certificate in environmental sciences. CORRECT ANSWER: A EXPLANATION/REFERENCE: The Act mandates the integration of climate change education into curricula and established the National Council on Climate Change.
QUESTION 15 In the Psychomotor domain, the stage of Mechanism is best defined as:,. A. The early stage of skill acquisition involving imitation and trial and error,. B. The intermediate stage where learned responses have become habitual and movements are performed with confidence,. C. The readiness to act, including mental, physical, and emotional preparedness. D. The creation of entirely new movement patterns to address novel problems. CORRECT ANSWER: B EXPLANATION/REFERENCE: Mechanism serves as the intermediate stage where physical movements have become habitual and proficient,.
QUESTION 16 According to the National Policy on Education, inclusive education is defined as a system that:,. A. Provides identical financial aid to every student regardless of their physical or mental status. B. Restricts the enrollment of students with disabilities to specialized "Special Schools" only. C. Provides opportunities for all citizens to be enrolled in school irrespective of gender, religion, or physical disability,. D. Merges the senior secondary and tertiary levels into a single technical vocational block. CORRECT ANSWER: C EXPLANATION/REFERENCE: Inclusive education provides access for all citizens irrespective of status, religion, gender, or disability,.
QUESTION 17 The Hawthorne experiments in administration proved that:,. A. Higher wages are the only factor that increases teacher productivity. B. Rigid bureaucratic rules are necessary for maintaining classroom discipline. C. Staff produce more and better work when they are consulted about changes and meetings are democratic,. D. Informal organizations within a school always hinder the achievement of objectives. CORRECT ANSWER: C EXPLANATION/REFERENCE: The Hawthorne experiments demonstrated that consultation and democratic involvement improve efficiency and learning experiences,.
QUESTION 18 Under the National Policy on Education, what is the stipulated caregiver-infant ratio for a Nursery setting?,,. A. 1:10. B. 1:15. C. 1:20. D. 1:25,,. CORRECT ANSWER: D EXPLANATION/REFERENCE: Paragraph 16(f) of the NPE specifies a 1:25 ratio for Nurseries, whereas Crèches are kept at 1:10,.
QUESTION 19 In Bloom’s Taxonomy, which cognitive level involves breaking down material into component parts to understand its organizational structure?,,. A. Comprehension,. B. Analysis,,. C. Synthesis,. D. Application,. CORRECT ANSWER: B EXPLANATION/REFERENCE: Analysis is the level where learners pull parts apart to see elements and their relationships,.
QUESTION 20 Which body is established in each State of the Federation and the FCT specifically to conduct preliminary investigations into professional misconduct allegations?. A. The Teachers Disciplinary Committee. B. The Federal Ministry of Education Inspectorate. C. The Teachers Investigating Panel (TIP). D. The Teachers Tribunal. CORRECT ANSWER: C EXPLANATION/REFERENCE: The TRCN Act establishes the State Teachers Investigating Panels to conduct preliminary inquiries into misbehavior before cases proceed to the Tribunal.
QUESTION 21 The "Mixed Scanning" model of decision-making, proposed by Amitai Etzioni, is best described as:,. A. A combination of rational high-level policy choices with smaller, flexible incremental steps,. B. A "rational-comprehensive" model that ignores political and social realities. C. A strategy that relies exclusively on the intuition of senior management without using data. D. A model that only allows for small, successive changes with no central policy goal. CORRECT ANSWER: A EXPLANATION/REFERENCE: Mixed scanning unites the rational comprehensiveness of the administrative model with the flexibility of incrementalism to manage complex issues,.
QUESTION 22 According to the National Teacher Policy (2024), the entry point for recruitment for a professional teacher holding a Master's in Education shall be:. A. Salary Grade Level 08. B. Salary Grade Level 09. C. Salary Grade Level 10. D. Salary Grade Level 12. CORRECT ANSWER: C EXPLANATION/REFERENCE: The policy stipulates SGL 08 for NCE, SGL 09 for B.Ed., SGL 10 for Masters, and SGL 12 for Ph.D. holders.
QUESTION 23 One of the specific goals of Assessment outlined in the 2013/2014 National Policy on Education is to:,. A. Replace all formative evaluations with culminating end-of-term papers. B. Increase the number of subjects required for graduation from eight to twelve,. C. Eliminate the intractable problems associated with traditional Paper Pencil Tests (PPT),. D. Ensure that students graduate before the age of 16. CORRECT ANSWER: C EXPLANATION/REFERENCE: The NPE aims to improve credibility by migrating toward Computer Based Tests (CBT) to eliminate traditional PPT problems,.
QUESTION 24 In Vygotsky's Sociocultural Theory, the "Zone of Proximal Development" (ZPD) is defined as:,. A. The maximum number of students that can be accommodated in a single classroom. B. The physical distance between a learner’s home and the school. C. The gap between what a student can do alone and what they can achieve with guidance or collaboration,. D. The period during which a teacher is under probation before licensing. CORRECT ANSWER: C EXPLANATION/REFERENCE: ZPD is the distance between actual developmental level (independent) and potential development under adult guidance.
QUESTION 25 According to the National Policy on Education, students in Senior Secondary schools shall select a minimum of how many subjects?,,. A. Eight (8) subjects,,. B. Seven (7) subjects. C. Nine (9) subjects. D. Ten (10) subjects. CORRECT ANSWER: A EXPLANATION/REFERENCE: Paragraph 39 of the NPE states that students are to select a minimum of eight (8) or a maximum of nine (9) subjects,,.`;

const RAW_FINANCE_ACCOUNTS_EXECUTIVE_PREMIUM = String.raw`FINANCE AND ACCOUNTS  MOCK EXAMS FOR EXECUTIVE PREMIUM 2

________________________________________
QUESTION 1
Under the Public Finance Management Act 2024, from which pool must the President appoint the Accountant-General of the Federation?
OPTIONS:
A. The pool of Directors of Finance and Accounts in the Civil Service of the Federation.
B. The Council of the Institute of Chartered Accountants of Nigeria (ICAN).
C. The pool of Permanent Secretaries in the Federal Ministry of Finance.
D. The membership of the Federal Executive Council.
CORRECT ANSWER: A
EXPLANATION/REFERENCE: Section 5(3)(a) of the PFM Act 2024 stipulates that the AGF shall be appointed from the pool of Directors of Finance and Accounts in the Civil Service of the Federation.
QUESTION 2
According to the Finance Act 2023, what is the increased fine for a public officer who awards or signs a contract without budget provision or procurement plans?
OPTIONS:
A. ₦1,000,000.
B. ₦10,000,000.
C. ₦5,000,000.
D. ₦500,000.
CORRECT ANSWER: B
EXPLANATION/REFERENCE: The Finance Act 2023 amended the CPORO Act to increase the fine for flouting due process in awarding contracts from ₦100,000 to ₦10,000,000.
QUESTION 3
Under IPSAS 33, first-time adopters are permitted a transitional relief period to develop reliable models for recognizing specific elements. What is the maximum duration of this relief?
OPTIONS:
A. Twelve (12) months.
B. Three (3) years.
C. Five (5) years.
D. One full budget cycle.
CORRECT ANSWER: B
EXPLANATION/REFERENCE: IPSAS 33 allows first-time adopters a three-year relief period from the date of adoption (January 1, 2016, in Nigeria) to recognize certain assets and liabilities.
QUESTION 4
In the Public Finance Management Act 2024, a willful or negligent failure to comply with the Act or Financial Regulations is classified as:
OPTIONS:
A. General Inefficiency.
B. Professional Misconduct.
C. Administrative Oversight.
D. Financial Misconduct.
CORRECT ANSWER: D
EXPLANATION/REFERENCE: Section 39(1) of the PFM Act 2024 explicitly states that failure to comply with the Act, regulations, or rules constitutes "financial misconduct".
QUESTION 5
Which officer is designated as the Chairman of the Losses Committee established under the PFM Act 2024?
OPTIONS:
A. The Auditor-General for the Federation.
B. The Accountant-General of the Federation.
C. The Minister of Finance.
D. The Chairman of the EFCC.
CORRECT ANSWER: A
EXPLANATION/REFERENCE: Section 15(1)(a) of the PFM Act 2024 establishes that the Auditor-General for the Federation shall serve as the Chairman of the Losses Committee.
QUESTION 6
For MDAs that are partially funded but generate additional revenue (e.g., teaching hospitals), what is the specific TSA implementation strategy?
OPTIONS:
A. All collections are kept in commercial banks until the end of the fiscal year.
B. Only 25% of gross earnings are remitted to the Consolidated Revenue Fund (CRF).
C. All collections go to CRF/TSA, except extra-budgetary receipts which go to linked sub-accounts at the CBN.
D. They are exempt from TSA provided they maintain an internal audit unit.
CORRECT ANSWER: C
EXPLANATION/REFERENCE: The implementation strategy for this category requires all collections to go to the CRF/TSA, but extra-budgetary receipts are paid into linked sub-accounts at the CBN.
QUESTION 7
Under Section 31 of the PFM Act 2024, what is the maximum duration the Accountant-General may withhold funds from a defaulting institution without the approval of the Minister?
OPTIONS:
A. 30 days.
B. 60 days.
C. 90 days.
D. 14 days.
CORRECT ANSWER: B
EXPLANATION/REFERENCE: The AGF shall not withhold any fund for more than 60 days without the approval of the Minister.
QUESTION 8
What is the primary purpose of the Government Integrated Financial Management Information System (GIFMIS) according to the sources?
OPTIONS:
A. To enable an executable budget by addressing weaknesses like unrealistic cash availability forecasts.
B. To replace the external audit functions of the Auditor-General.
C. To allow MDAs to maintain multiple commercial bank accounts for better liquidity.
D. To facilitate the recruitment of only ICAN-certified accountants into the service.
CORRECT ANSWER: A
EXPLANATION/REFERENCE: The immediate purpose of GIFMIS is to enable an executable budget by addressing weaknesses such as lack of realistic cash forecasts and multiple bank accounts that make control impossible.
QUESTION 9
Under the Public Procurement Act 2007, an Accounting Officer’s liability for a breach is:
OPTIONS:
A. Shared equally with the Tenders Board.
B. Absolved if the task was delegated to a subordinate in writing.
C. Personal and continues even if the act was carried out by a subordinate.
D. Limited only to the value of the fine imposed by the BPP.
CORRECT ANSWER: C
EXPLANATION/REFERENCE: The Accounting Officer is personally liable for breaches whether or not the act was carried out by them or a person to whom they delegated responsibility.
QUESTION 10
A public officer who receives an audit query regarding the inflation of contracts is required to respond within how many days?
OPTIONS:
A. 5 days.
B. 7 days.
C. 14 days.
D. 21 days.
CORRECT ANSWER: A
EXPLANATION/REFERENCE: The codification of offences specifies a strict 5-day time limit for responding to queries on contract inflation.
QUESTION 11
What penalty does the PFM Act 2024 impose on a bank that fails to remit government revenue within five working days of collection?
OPTIONS:
A. A fixed fine of ₦1,000,000 per default.
B. Immediate revocation of the bank’s operating license.
C. Surcharge of 25% of the total amount collected.
D. 5% penalty on the sum collected for every day of default.
CORRECT ANSWER: D
EXPLANATION/REFERENCE: Section 28(3) of the PFM Act 2024 mandates a 5% penalty on the sum collected for every day of default.
QUESTION 12
Under IPSAS 24, when a public sector entity makes its approved budget public, what is a mandatory disclosure in its financial statements?
OPTIONS:
A. A list of all contractors who bid for government projects.
B. An explanation of the reasons for material differences between the budget and actual amounts.
C. The personal asset declarations of the top management team.
D. A comparison with the budgets of neighboring ECOWAS countries.
CORRECT ANSWER: B
EXPLANATION/REFERENCE: IPSAS 24 requires disclosure and explanation for the reasons for material differences between budgeted and actual amounts to enhance accountability.
QUESTION 13
Within what timeframe must the Accountant-General transmit the Consolidated Financial Statements of the Federal Government to the Auditor-General?
OPTIONS:
A. Within 30 days after the end of the financial year.
B. Not later than June 30 of the following year.
C. Within six months after the end of the financial year.
D. Within three months after the end of the financial year.
CORRECT ANSWER: D
EXPLANATION/REFERENCE: Section 33(2) of the PFM Act 2024 requires the AGF to collate and consolidate financial statements and transmit them to the AuGF within three months of the year-end.
QUESTION 14
What is the core function of the Integrated Payroll and Personnel Information System (IPPIS)?
OPTIONS:
A. To allow MDAs to recruit staff without Federal Civil Service Commission approval.
B. To manage the investment of the Federation Account in foreign securities.
C. To provide a platform for local governments to borrow from the capital market.
D. To centralize the payment of salaries and wages with appropriate deductions for 3rd party payments.
CORRECT ANSWER: D
EXPLANATION/REFERENCE: IPPIS is a centralized payroll system that allows salaries to be paid directly to employee accounts while managing deductions and remittances for 3rd party agencies.
QUESTION 15
In the hierarchy of control, the Minister of Finance is responsible for which of the following under the PFM Act 2024?
OPTIONS:
A. Directly auditing the accounts of all federal courts.
B. Coordinating and harmonizing policies for the compilation of the Federal Government budget.
C. Personally signing all Local Purchase Orders (LPOs) for MDAs.
D. Serving as the Chairman of the National Assembly Finance Committee.
CORRECT ANSWER: B
EXPLANATION/REFERENCE: Section 4(d) of the PFM Act 2024 tasks the Minister with coordinating and harmonizing decisions related to the budget compilation.
QUESTION 16
What specific objective distinguishes a Value-for-Money (Performance) Audit?
OPTIONS:
A. To ensure the arithmetical accuracy of the cash book.
B. To verify that every payment voucher has a ₦50 postage stamp.
C. To ascertain the level of economy, efficiency, and effectiveness of government projects.
D. To confirm that the Accountant-General is a member of a professional body.
CORRECT ANSWER: C
EXPLANATION/REFERENCE: A Value-for-Money audit is designed to ascertain the "3 Es"—economy, efficiency, and effectiveness.
QUESTION 17
The Accountant-General is empowered by the PFM Act 2024 to take what action regarding Self-Accounting Status?
OPTIONS:
A. Grant, suspend, or withdraw self-accounting status from public institutions.
B. Require all self-accounting units to use only ICAN-approved software.
C. Delegate the power to grant status to the Director of Internal Audit.
D. Grant status only to MDAs that have no outstanding audit queries.
CORRECT ANSWER: A
EXPLANATION/REFERENCE: Section 7(1)(j) of the PFM Act 2024 gives the AGF the power to grant, suspend, or withdraw self-accounting status.
QUESTION 18
Which segment of the National Chart of Accounts (NCOA) answers the question "Financed by"?
OPTIONS:
A. Economic Segment.
B. Administrative Segment.
C. Funds Segment.
D. Geographic Segment.
CORRECT ANSWER: C
EXPLANATION/REFERENCE: The Funds segment addresses the "Financed by" element, referring to the various pools of resources for financing activities.
QUESTION 19
What is a key function of the Cash Management Committee under the PFM Act 2024?
OPTIONS:
A. To prepare the Consolidated Cash Plan referred to in the Fiscal Responsibility Act.
B. To decide which commercial banks should hold government deposits.
C. To approve personal advances for GL 15-17 officers.
D. To manage the physical distribution of cash to Federal Pay Offices.
CORRECT ANSWER: A
EXPLANATION/REFERENCE: Section 14(a) of the PFM Act 2024 mandates the Cash Management Committee to prepare the Consolidated Cash Plan.
QUESTION 20
In the event of a loss of funds by an officer on Grade Level 10 and below, where no fraud is involved, who is empowered to authorize a surcharge?
OPTIONS:
A. The Accountant-General of the Federation.
B. The Accounting Officer (Permanent Secretary).
C. The Minister of Finance.
D. The Auditor-General for the Federation.
CORRECT ANSWER: B
EXPLANATION/REFERENCE: Accounting Officers are personally empowered to surcharge officers responsible for cash losses of ₦50,000 or below, provided the officer is not above GL 10.
QUESTION 21
The Minister must cause Monthly and Annual Fiscal Operation Reports of the Federation to be prepared within how many days?
OPTIONS:
A. 14 days after the end of the period.
B. 30 days after the end of the period.
C. 60 days after the end of the period.
D. 90 days after the end of the period.
CORRECT ANSWER: B
EXPLANATION/REFERENCE: Section 35 of the PFM Act 2024 stipulates that these reports be prepared not later than 30 days after the period end.
QUESTION 22
Under IPSAS 39 (Employee Benefits), how should remeasurements of the net defined benefit liability (asset) be recognized?
OPTIONS:
A. In the statement of financial performance as a recurrent expense.
B. As a deferred asset in the statement of assets and liabilities.
C. Directly in net assets/equity.
D. They are not recognized until the employee actually retires.
CORRECT ANSWER: C
EXPLANATION/REFERENCE: IPSAS 39 requires remeasurements to be recognized in net assets/equity and not reclassified to surplus or deficit in subsequent periods.
QUESTION 23
Under the PFM Act 2024, which of the following is prohibited regarding virement?
OPTIONS:
A. Virement from one sub-head to another within the same head.
B. Virement for the purpose of paying staff salaries.
C. Virement involving funds from the Contingencies Fund.
D. Virement from one MDA to another, except as approved by the National Assembly.
CORRECT ANSWER: D
EXPLANATION/REFERENCE: Section 30(4) of the PFM Act 2024 states there shall be no virement from one MDA to another or one policy area to another except as approved by the National Assembly.
QUESTION 24
In government accounting, Unallocated Stores are defined as:
OPTIONS:
A. Stores purchased for general stock where the final vote of charge is not determined at purchase.
B. Moveable property purchased from public funds but not yet assigned to an officer.
C. Stores that have been condemned by a Board of Survey.
D. Non-expendable assets like buildings and land.
CORRECT ANSWER: A
EXPLANATION/REFERENCE: Unallocated stores are purchased for general stock rather than a particular work, and their final cost charge is only determined upon use.
QUESTION 25
The Internal Audit unit in a public institution, under the PFM Act 2024, shall:
OPTIONS:
A. Be subordinate to the Director of Finance and Accounts.
B. Report only to the Accountant-General of the Federation.
C. Have the power to stop the Accountant-General from issuing Treasury Circulars.
D. Be independent in its functions and report to the Accounting Officer.
CORRECT ANSWER: D
EXPLANATION/REFERENCE: Section 41(1) of the PFM Act 2024 stipulates that internal audit shall be independent and render reports to the Accounting Officer.`;

const psrExecutivePremium = parseBatch(RAW_PSR_EXECUTIVE_PREMIUM, "psr");
const frExecutivePremium = parseBatch(RAW_FR_EXECUTIVE_PREMIUM, "fr");
const currentAffairsExecutivePremium = parseBatch(RAW_CURRENT_AFFAIRS_EXECUTIVE_PREMIUM, "ca");
const medicalOfficersExecutivePremium = parseBatch(RAW_MEDICAL_OFFICERS_EXECUTIVE_PREMIUM, "mo");
const medicalLaboratoryScienceExecutivePremium = parseBatch(RAW_MEDICAL_LAB_SCIENCE_EXECUTIVE_PREMIUM, "mls");
const educationOfficersExecutivePremium = parseBatch(RAW_EDUCATION_EXECUTIVE_PREMIUM, "edu");
const financeAccountsExecutivePremium = parseBatch(RAW_FINANCE_ACCOUNTS_EXECUTIVE_PREMIUM, "fa");

const EXECUTIVE_PREMIUM_BANK = {
  medical_officers: {
    trackId: "medical_officers",
    trackLabel: "Medical Officers",
    sections: {
      psr: psrExecutivePremium,
      fr: frExecutivePremium,
      currentAffairs: currentAffairsExecutivePremium,
      cadre: medicalOfficersExecutivePremium
    }
  },
  medical_laboratory_science: {
    trackId: "medical_laboratory_science",
    trackLabel: "Medical Laboratory Science",
    sections: {
      psr: psrExecutivePremium,
      fr: frExecutivePremium,
      currentAffairs: currentAffairsExecutivePremium,
      cadre: medicalLaboratoryScienceExecutivePremium
    }
  },
  education_officers: {
    trackId: "education_officers",
    trackLabel: "Education Officers",
    sections: {
      psr: psrExecutivePremium,
      fr: frExecutivePremium,
      currentAffairs: currentAffairsExecutivePremium,
      cadre: educationOfficersExecutivePremium
    }
  },
  finance_accounts: {
    trackId: "finance_accounts",
    trackLabel: "Finance & Accounts",
    sections: {
      psr: psrExecutivePremium,
      fr: frExecutivePremium,
      currentAffairs: currentAffairsExecutivePremium,
      cadre: financeAccountsExecutivePremium
    }
  }
};

function cloneQuestions(questions) {
  return questions.map((question, index) => ({
    ...question,
    id: question.id ?? `q-${index + 1}`
  }));
}

function getExamQuestionsForTrack(trackId) {
  const track = EXECUTIVE_PREMIUM_BANK[trackId];

  if (!track) {
    throw new Error(`No question bank found for track: ${trackId}`);
  }

  const questions = [
    ...cloneQuestions(track.sections.psr).map((q) => ({ ...q, stack: "PSR" })),
    ...cloneQuestions(track.sections.fr).map((q) => ({ ...q, stack: "FR" })),
    ...cloneQuestions(track.sections.currentAffairs).map((q) => ({ ...q, stack: "Current Affairs" })),
    ...cloneQuestions(track.sections.cadre).map((q) => ({ ...q, stack: track.trackLabel }))
  ];

  if (questions.length !== 100) {
    throw new Error(`${track.trackLabel} must contain exactly 100 questions. Found ${questions.length}.`);
  }

  return questions;
}

function validateExecutivePremiumBank() {
  return Object.values(EXECUTIVE_PREMIUM_BANK).map((track) => ({
    track: track.trackLabel,
    psr: track.sections.psr.length,
    fr: track.sections.fr.length,
    currentAffairs: track.sections.currentAffairs.length,
    cadre: track.sections.cadre.length,
    total:
      track.sections.psr.length +
      track.sections.fr.length +
      track.sections.currentAffairs.length +
      track.sections.cadre.length
  }));
}
