import { mkdirSync, writeFileSync } from "node:fs";

// One short text to thank the reader: a long night of careful reading,
// landing somewhere small and real — a held breath finally let out —
// and a release at the end. Nothing more is asked of the reader.
const text =
  "You read all night, slow as embers settling in the grate. Somewhere a window that rattled all winter is quiet now, and a woman who has been holding her breath finally lets it out. The room is warm. Nothing more is asked of you. Rest now; the morning can wait.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
