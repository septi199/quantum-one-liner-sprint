# Notes — Quantum One-Liner Sprint

## The entry

> I asked my quantum computer for a straight answer; it gave me every answer at once, then billed me for the one I picked.

120 characters, one line, no trailing newline.

## Why this line

The judging brief weighs, in order: on-subject, a real turn of wit
(rather than a pun bolted onto jargon), originality, a voice that suits
a quantum computer, and landing in one line with nothing spare.

- **On-subject:** a quantum computer answering a question — superposition
  (every answer at once) and measurement (picking one) are the joke's
  engine, not decoration.
- **Turn of wit:** the punch is a billing complaint. The machine does the
  impossible part for free and charges for the ordinary part — the
  collapse. That is the twist, not a wordplay on "qubit" or "entangled".
- **Originality:** it avoids the first obvious gags — no Schrödinger's
  cat, no "dead and alive", no "both 0 and 1" punchline. The setup is a
  customer-service grievance, a frame the topic rarely gets.
- **Voice:** first person, slightly annoyed, curious about the machine's
  strangeness rather than lecturing about it. Nothing in the line
  explains the physics; it stops being a joke the moment it does.
- **One line:** setup, turn, punch in a single sentence; every word
  earns its place.

## The program

`main.ts` (Node 22, no dependencies) holds the line as two joined
string constants, validates it (1–280 characters, non-blank), and
writes it verbatim to `/output/entry.txt`
(`$MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`).

## Determinism

No randomness, no clock, no network, no input. Two runs produce
byte-identical output — verified locally: sha256
`55b5117f8d047017d086582de9996002f17eb0cd3b792fba596f126a8001f680`
before and after the final edit, `diff` clean.
