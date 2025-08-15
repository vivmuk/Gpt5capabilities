# GPT‑5 Prompt Optimizer (Web)

A lightweight, client‑side React app to explore GPT‑5 capabilities and generate optimized prompts using 11 proven prompting techniques. The Prompt Optimizer produces two outputs per request:

- Optimized Prompt: a fenced `text` code block you can copy/paste
- Example Answer: a brief sample response (<= 8 lines)

## Techniques Reference

This implementation follows the 11 techniques summarized in the GPT‑5 prompting guide:

- Think/Work Harder (+ Ultra‑Think)
- Planning Phases (and Mental To‑Do)
- Be Extremely Explicit
- Structure Your Prompts
- Complex Prompts (Reasoning & Validation)
- Share Thought Process
- Avoid Conflicting Instructions
- Iteration via Excellence Rubric
- Metaprompting
- Parallel Processing
- Reasoning Effort and Verbosity

Source: [GPT‑5 prompting guide](https://cookbook.openai.com/examples/gpt-5/gpt-5_prompting_guide)

## Local Dev

- Serve locally (Python): `python -m http.server 8000` → open http://localhost:8000
- Edit `gpt_5_capability_explorer_interactive_website.jsx`
- Use the Prompt Optimizer view (top bar → Prompt Optimizer)

## Notes

- Uses in‑browser Babel and Tailwind CDN for simplicity; for production, precompile and install Tailwind via PostCSS/CLI.
- Calls the Venice API; set your key in the UI (preferred) or edit the file if you understand the risks.
