# QA Checklist

- [ ] All 36 questions display correctly
- [ ] All 9 sections advance correctly
- [ ] Back navigation preserves answers
- [ ] Score calculates correctly (test with all 0s = 0, all 3s = 108)
- [ ] Each tier fires at correct score boundary
- [ ] Weakest 3 categories identified correctly
- [ ] Category-specific recommendations match correct category
- [ ] Mautic submission fires on lead capture submit
- [ ] Honeypot silently rejects spam
- [ ] "View Summary Without Submitting" shows summary results
- [ ] Print/PDF layout renders cleanly
- [ ] Mobile responsive on 375px viewport
- [ ] All CTA links go to correct URLs
- [ ] UTM parameters captured and submitted to Mautic
- [ ] Disclaimer appears on results screen
- [ ] Progress bar advances correctly through sections
- [ ] Validation prevents advancing without answering all 4 questions
- [ ] App loads in under 3 seconds

## Test Data

**All Strong (108/108):** All answers = 3 → Score: 108 → Tier 1: Ready to Scale Outreach

**All Weak (0/108):** All answers = 0 → Score: 0 → Tier 4: Rebuild Readiness Before Expanding Outreach

**Mixed Test:**

| Category | Answers | Score |
|---|---|---|
| 1. Sponsor / GP Credibility | 3+3+3+3 | 12 |
| 2. Offer Structure & Terms | 2+2+2+2 | 8 |
| 3. Investor-Fit Targeting | 1+1+1+1 | 4 |
| 4. Liquidity / Exit Logic | 0+0+0+0 | 0 |
| 5. Investor Materials | 3+3+3+3 | 12 |
| 6. Data Room Readiness | 2+2+2+2 | 8 |
| 7. Outreach & Messaging | 1+1+1+1 | 4 |
| 8. Follow-Up Discipline | 0+0+0+0 | 0 |
| 9. Soft-Circle & Closing | 2+2+2+2 | 8 |

Total = 56 → Tier 3: Raise Likely Stalling Due to Readiness Gaps
Weakest: Category 4 (0), Category 8 (0), Category 3 (4)
