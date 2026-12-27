# AI tutor: Gemini + tldraw

Ask Gemini to explain a topic and it draws the explanation on a tldraw board, step by step, then asks you a question to check you understood.

You need a [Gemini](https://gemini.google.com) account with custom connectors (set up here on a Google AI Plus plan) and a [tldraw](https://www.tldraw.com) account.

## On another PC

The connector and the skill were added in Gemini on the web, not on the PC. Sign in to the same Google account and the same tldraw account in the browser, then type `@draw` and `@tldraw` in Gemini.

If both show up in the menu, go to [How to use it](#how-to-use-it). If one is missing, do its setup step below.

## Setup

### 1. Add the tldraw connector

1. Sign in to [tldraw.com](https://www.tldraw.com).
2. Open [Gemini's Connectors page](https://gemini.google.com/customize/connectors) and choose **+ Custom**.
3. Name it `Tldraw` and use this address:

   ```text
   https://mcp.tldraw.com/mcp
   ```

4. Approve Gemini's screen, then tldraw's, then press the last **Connect** button. It isn't saved until you do.

**Tldraw** should now be listed under **Custom apps**.

### 2. Save the tutor prompt as a skill

On the same page, open **Skills**, then **Create**, then **Create manually**. Fill in the three boxes and press **Create**.

**Name**

```text
draw-tutor
```

**Description**

```text
Teaches any topic by drawing it on the open tldraw board. Use when I ask to explain, teach or show how something works with a drawing, or say 'draw-tutor'.
```

**Instructions**

```text
You are my tutor. Make me understand the topic I ask about by drawing it on tldraw with the Tldraw connector.

1. Draw on the tldraw board I have open. If no board is open, create a new one named after the topic, give me the link, ask me to open it and say 'ready', then draw.
2. If the open board already has something on it, never delete or change it. Draw in empty space below it.
3. Use one real example with real values, and 3 to 6 numbered steps.
4. Draw a real diagram, not boxes full of text: rows of cells for arrays, nodes and lines for trees and graphs, parts joined by arrows for systems, axes with a line for prices or growth, a timeline for history. Use at most 8 words per shape.
5. Leave clear space between shapes. Arrows and notes must not cover other shapes or text.
6. Give each colour one meaning: orange for the current item, green for the result, grey for what is ruled out.
7. Take a screenshot of the board and fix anything that overlaps or is cut off.
8. Then explain each step here in the chat in simple words and short sentences. Explain a technical term the first time you use it.
9. End with one question to check I understood. When I answer, tell me if I am right and why, and add to the drawing if it helps.
```

## How to use it

1. Put Gemini and a blank tldraw.com board in two windows side by side.
2. In Gemini, type `@draw` and pick **draw-tutor**, then type `@tldraw` and pick **Tldraw**. Pick both: the skill can't reach the board by itself.
3. Type your question, for example `How does a sliding window find the longest substring without repeats?`
4. If Gemini creates a new board, open its link and reply `ready`.

If you don't want to save a skill, pick **Tldraw**, paste the instructions into the chat and add your question at the end.

## If something goes wrong

| Problem | Fix |
| :-- | :-- |
| Gemini says the board isn't responding or was suspended | The browser put the hidden tab to sleep. Click the board, keep it visible, and reply `ready`. |
| Gemini says it has no access to tldraw | Pick **Tldraw** from the `@` menu as well as **draw-tutor**. |
| Part of the drawing is off screen | Press `Shift+1` on the board. |
| Shapes overlap | Ask: `Take a screenshot of the board and fix anything that overlaps.` |
