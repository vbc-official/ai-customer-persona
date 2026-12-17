---
name: ai-customer-persona
description: "Build research-backed buyer personas, Jobs-to-be-Done profiles, and empathy maps. / Phác họa chân dung khách hàng mục tiêu, động lực mua hàng và bản đồ thấu cảm."
metadata:
  title: "AI Customer Persona"
  group: "Global Bilingual"
  target_users: "Product & Marketing Teams / Đội sản phẩm, Marketing"
  menu_categories:
    - "Marketing"
    - "Business"
  version: "1.0.0"
---

# AI Customer Persona

Create actionable, research-grounded buyer personas powered by Jobs-to-be-Done (JTBD), empathy mapping, buying triggers, and channel-messaging alignment.
Xây dựng chân dung khách hàng mục tiêu có tính ứng dụng cao dựa trên khung Jobs-to-be-Done (JTBD), bản đồ thấu cảm, tác nhân kích hoạt mua hàng và thông điệp theo kênh.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- Defining Ideal Customer Profiles (ICP) and buyer personas for a new product, GTM launch, or market expansion.
  (Xác định chân dung khách hàng lý tưởng ICP và người mua cho sản phẩm mới hoặc kế hoạch mở rộng thị trường.)
- Translating raw customer interviews, reviews, or support tickets into structured JTBD insights.
  (Chuyển hóa dữ liệu phỏng vấn, đánh giá khách hàng hoặc ticket CSKH thành insight theo khung JTBD.)
- Aligning product, sales, and marketing teams around real objections, buying criteria, and messaging hooks.
  (Đồng bộ đội sản phẩm, kinh doanh và marketing về rào cản mua hàng, tiêu chí lựa chọn và thông điệp chủ đạo.)
- Segmenting broad audiences into distinct primary and secondary personas with clear prioritization.
  (Phân tách tệp khách hàng rộng thành các nhóm chân dung chính và phụ có thứ tự ưu tiên rõ ràng.)

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Gather key inputs without over-questioning:

1. **Product / Service & Category / Sản phẩm & Ngành hàng**: B2B SaaS, D2C e-commerce, local service, or education.
   - *Default*: Infer B2B vs. B2C structure from the product description.
2. **Evidence Source / Nguồn dữ liệu đầu vào**: Interview notes, reviews, analytics, or hypothesis-only.
   - *Default*: Label clearly when insights are *Hypothesis (needs validation)* vs. *Research-backed*.
3. **Number of Personas / Số lượng chân dung**: Single primary ICP or 2-3 contrasting segments.
   - *Default*: 1 Primary Persona + 1 Secondary/Anti-Persona if not specified.
4. **Target Market & Language / Thị trường & Ngôn ngữ**: Local (Vietnam), Global, or Bilingual.
   - *Default*: Match the user's prompt market and language.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Anchor Demographics & Context / Định vị bối cảnh & nhân khẩu học**:
   - Capture role or life stage, budget authority, daily workflow, tools used, and decision environment.
   - Skip irrelevant trivia (favorite coffee, hobbies) unless it directly shapes buying behavior or channel habits.
2. **Deconstruct Jobs-to-be-Done (JTBD) / Phân tích Jobs-to-be-Done**:
   - **Functional Job**: The practical task they need to accomplish and the metric they care about.
   - **Emotional Job**: How they want to feel (confident, relieved, in control, safe).
   - **Social Job**: How they want to be perceived by peers, bosses, clients, or family.
3. **Map Pain, Gain & Buying Triggers / Bản đồ Nỗi đau, Lợi ích & Tác nhân kích hoạt**:
   - Identify the exact "push" (frustration with status quo or failed workaround) and "pull" (desired future state) moments that initiate a search for a solution.
   - Note what happens if they do nothing (cost of inaction).
4. **Document Objections & Buying Criteria / Ghi nhận Rào cản & Tiêu chí chọn mua**:
   - List top 3-5 objections (price, switching cost, trust, time, internal buy-in) and the exact proof required to overcome each.
   - Rank the top 3 decision criteria they use to compare alternatives.
5. **Build the Empathy Map & Channel Alignment / Bản đồ Thấu cảm & Định hướng kênh**:
   - Summarize Think & Feel, See, Say & Do, and Hear in concrete, quote-like statements.
   - Map preferred discovery channels, trusted proof formats (reviews, case studies, demos), and high-resonance messaging hooks.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Present each persona as a scannable decision card:

- **Persona Snapshot**: Name/Archetype, Segment Role, Buying Power, Evidence Status (Validated vs. Hypothesis).
- **JTBD Profile**: Functional, Emotional, and Social jobs.
- **Empathy Map**: Think & Feel | See | Say & Do | Hear.
- **Triggers, Pains & Gains**: Push/pull triggers and cost of inaction.
- **Objections & Counter-Proof Matrix**: Objection -> Root Fear -> Proof/Message Needed.
- **Channel & Messaging Playbook**: Where to reach them, 3 headline hooks, and words/angles to avoid.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Confirm all quality gates before output:

- [ ] Persona focuses on buying behavior and JTBD rather than irrelevant demographic trivia.
- [ ] Functional, emotional, and social jobs are all explicitly articulated.
- [ ] Assumptions are transparently tagged as *Hypothesis* if no user research data was provided.
- [ ] Every listed objection has a concrete counter-proof or product/offer response.
- [ ] Messaging hooks and channel choices directly connect back to the persona's pains and triggers.
- [ ] Empathy map quotes sound like real customer speech rather than marketing jargon.
- [ ] If multiple personas are created, each has a distinct decision trigger and priority rank (Primary vs. Secondary).
- [ ] EN and VI formats checked against [references/templates.md](./references/templates.md).

### Quick Guardrails / Lưu ý vận hành
- Never present speculative persona details as verified research; mark unvalidated assumptions clearly and suggest 3 quick validation questions for customer interviews.
- Keep each persona actionable enough that a copywriter or ad buyer can write a campaign from it immediately.
- Distinguish between the **User** (who uses the product daily), the **Buyer** (who controls the budget), and the **Champion** (who recommends it) in B2B contexts.
- Avoid stereotyping by age or gender alone; anchor differences in workflows, constraints, and decision triggers.
- Include at least one concrete "anti-persona" note when helpful so teams know who *not* to target with ad spend.
- Review Vietnamese vs. English cultural buying cues (e.g., peer/group trust, COD/warranty reassurance, family consensus).
- Map where the persona hangs out *before* they are actively shopping (podcasts, Facebook groups, newsletters) vs. *when* they are ready to buy (Google Search, Shopee Mall, G2/Capterra).
- Connect each emotional job directly to visual and copywriting choices (e.g., calm, uncluttered proof vs. high-energy urgency).
- Revisit and update personas quarterly as new support tickets, win/loss notes, and review patterns emerge.
- Keep persona names memorable and role-based (e.g., "Overloaded Ops Lead") so teams actually reference them in meetings.
- Pair every persona card with 2-3 recommended landing page or ad creative angles tailored to their primary trigger.
- Flag any seasonal or budget-cycle timing (e.g., Q4 planning, Tet shopping, back-to-school) that shifts buying urgency.
