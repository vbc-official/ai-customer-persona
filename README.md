# AI Customer Persona

> **EN:** Build research-backed buyer personas, Jobs-to-be-Done profiles, and empathy maps | **VI:** Phác họa chân dung khách hàng mục tiêu, động lực mua hàng và bản đồ thấu cảm
> **Target Users / Đối tượng:** Product & Marketing Teams / Đội sản phẩm, Marketing | **Group:** Global Bilingual | **Categories:** `Marketing, Business`

Build research-backed buyer personas, Jobs-to-be-Done profiles, and empathy maps. Phác họa chân dung khách hàng mục tiêu, động lực mua hàng và bản đồ thấu cảm.

---

## When to Use / Khi nào sử dụng

- Defining Ideal Customer Profiles (ICP) and buyer personas for a new product, GTM launch, or market expansion.
- Translating raw customer interviews, reviews, or support tickets into structured JTBD insights.
- Aligning product, sales, and marketing teams around real objections, buying criteria, and messaging hooks.
- Segmenting broad audiences into distinct primary and secondary personas with clear prioritization.

## Workflow / Quy trình thực hiện

1. **Anchor Demographics & Context / Định vị bối cảnh & nhân khẩu học**:
2. **Deconstruct Jobs-to-be-Done (JTBD) / Phân tích Jobs-to-be-Done**:
3. **Map Pain, Gain & Buying Triggers / Bản đồ Nỗi đau, Lợi ích & Tác nhân kích hoạt**:
4. **Document Objections & Buying Criteria / Ghi nhận Rào cản & Tiêu chí chọn mua**:
5. **Build the Empathy Map & Channel Alignment / Bản đồ Thấu cảm & Định hướng kênh**:

## Inside This Skill / Tài liệu bên trong

- [skills/ai-customer-persona/SKILL.md](./skills/ai-customer-persona/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-customer-persona/references/templates.md](./skills/ai-customer-persona/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-customer-persona.git
```

### Antigravity (Plugin)
Copy `ai-customer-persona/` into your plugins directory / Chép thư mục `ai-customer-persona/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-customer-persona\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-customer-persona/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-customer-persona/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-customer-persona/SKILL.md` and bilingual templates in `skills/ai-customer-persona/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Defining Ideal Customer Profiles (ICP) and buyer personas for a new product, GTM launch, or market expansion"*
- *"Translating raw customer interviews, reviews, or support tickets into structured JTBD insights"*
- *"Aligning product, sales, and marketing teams around real objections, buying criteria, and messaging hooks"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
