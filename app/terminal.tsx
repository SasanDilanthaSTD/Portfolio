"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent, MouseEvent } from "react";
import { GlitchField } from "./glitch-field";
import { profile } from "./portfolio";
import { completeCommand, displayPath, homeDirectory, runCommand } from "./terminal-shell";

type Entry = {
  directory: string;
  command: string;
  output: ReturnType<typeof runCommand>;
};

function Prompt({ directory }: { directory: string }) {
  return (
    <span className="prompt" aria-hidden="true">
      <span className="prompt-host">visitor@portfolio</span>:<span className="prompt-path">{displayPath(directory)}</span>$
    </span>
  );
}

export function Terminal({ active, onHide }: { active: boolean; onHide: () => void }) {
  const [directory, setDirectory] = useState(homeDirectory);
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]);
  const historyPosition = useRef(0);
  const draft = useRef("");

  useEffect(() => {
    if (active && window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus({ preventScroll: true });
  }, [active]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (viewport) viewport.scrollTop = viewport.scrollHeight;
  }, [entries]);

  function resetInput() {
    historyPosition.current = history.current.length;
    draft.current = "";
    setInput("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedCommand = input.trim();
    if (trimmedCommand) history.current.push(trimmedCommand);

    const output = runCommand(input, directory, history.current);
    if (output.directory) setDirectory(output.directory);
    resetInput();
    setEntries((previous) => output.clear ? [] : [...previous, { directory, command: input, output }]);
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing) return;

    const field = event.currentTarget;
    if (event.ctrlKey && !event.shiftKey && !event.altKey && !event.metaKey) {
      const start = field.selectionStart ?? input.length;
      const end = field.selectionEnd ?? input.length;
      if (event.key === "l") {
        event.preventDefault();
        setEntries([]);
      } else if (event.key === "c" && start === end) {
        event.preventDefault();
        setEntries((previous) => [...previous, { directory, command: `${input}^C`, output: {} }]);
        resetInput();
      } else if (event.key === "a" || event.key === "e") {
        event.preventDefault();
        const position = event.key === "a" ? 0 : input.length;
        field.setSelectionRange(position, position);
      } else if (event.key === "u" || event.key === "k") {
        event.preventDefault();
        field.setRangeText("", event.key === "u" ? 0 : start, event.key === "u" ? end : input.length, "start");
        setInput(field.value);
      }
      return;
    }

    if (event.altKey || event.metaKey || event.shiftKey) return;

    if (event.key === "Tab" && field.selectionStart === input.length && field.selectionEnd === input.length) {
      const completion = completeCommand(input, directory);
      if (completion !== undefined) {
        event.preventDefault();
        setInput(completion);
      }
    }

    if ((event.key === "ArrowUp" || event.key === "ArrowDown") && history.current.length) {
      event.preventDefault();
      const end = history.current.length;
      if (historyPosition.current === end) draft.current = input;
      const direction = event.key === "ArrowUp" ? -1 : 1;
      historyPosition.current = Math.max(0, Math.min(end, historyPosition.current + direction));
      setInput(history.current[historyPosition.current] ?? draft.current);
    }
  }

  function focusOnBackground(event: MouseEvent<HTMLDivElement>) {
    if (event.target === inputRef.current) return;
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus();
  }

  return (
    <section className="terminal" aria-label="Portfolio terminal">
      <div className="terminal-titlebar">
        <div className="terminal-lights">
          <button className="terminal-hide" type="button" aria-label="Minimize terminal" onClick={onHide} />
          <i aria-hidden="true" /><i aria-hidden="true" />
        </div>
        <h1 aria-label={`${profile.name} portfolio terminal`}><span className="terminal-mark" aria-hidden="true" /> portfolio.sh</h1>
      </div>

      <div className="terminal-surface">
        <div className="terminal-art" aria-hidden="true">
          <GlitchField active={active} />
          <div className="terminal-reticle" />
          <span className="bird-signal" />
        </div>

        <div className="terminal-viewport" ref={viewportRef} onClick={focusOnBackground}>
          <div role="log" aria-label="Command output">
            {entries.map(({ directory, command, output }, index) => (
              <div className="terminal-entry" key={index}>
                <div className="terminal-command"><Prompt directory={directory} /><span>{command}</span></div>
                {output.text !== undefined && <pre className="terminal-output">{output.text || "\n"}</pre>}
              </div>
            ))}
          </div>
          <form className="terminal-command terminal-form" onSubmit={submit}>
            <Prompt directory={directory} />
            <input ref={inputRef} aria-label="Terminal command" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={handleKey} autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} enterKeyHint="go" />
          </form>
        </div>
      </div>
    </section>
  );
}
