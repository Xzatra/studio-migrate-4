import { useEffect, useRef, useState } from "react";
import { ChevronDown, Check } from "lucide-react";

/*
 * Custom dropdown styled like the rest of the contact form (native <select>
 * menus can't be styled). Accessible listbox with full keyboard support.
 */
export function GoalDropdown({
  options,
  value,
  onChange,
  invalid,
  describedBy,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  invalid: boolean;
  describedBy?: string | undefined;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const openMenu = () => {
    const idx = options.indexOf(value);
    setActive(idx >= 0 ? idx : 0);
    setOpen(true);
  };

  const choose = (i: number) => {
    const next = options[i];
    if (next !== undefined) onChange(next);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        openMenu();
      }
      return;
    }
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a >= last ? 0 : a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a <= 0 ? last : a - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(last);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape" || e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={`cf-dd${open ? " is-open" : ""}`}>
      <button
        ref={buttonRef}
        type="button"
        id="contact-goal"
        className={`cf-input cf-dd-trigger${value ? "" : " is-empty"}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="contact-goal-list"
        aria-labelledby="contact-goal-label contact-goal"
        aria-invalid={invalid}
        aria-describedby={describedBy}
        aria-activedescendant={open ? `contact-goal-opt-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={onKeyDown}
      >
        <span className="cf-dd-value">{value || "What is your primary goal for this call?"}</span>
        <span aria-hidden="true" className="cf-input-icon">
          <ChevronDown className="cf-glyph cf-dd-chevron" />
        </span>
      </button>
      {open && (
        <ul
          id="contact-goal-list"
          role="listbox"
          aria-labelledby="contact-goal-label"
          className="cf-dd-list"
        >
          {options.map((goal, i) => {
            const selected = goal === value;
            return (
              <li
                key={goal}
                id={`contact-goal-opt-${i}`}
                role="option"
                aria-selected={selected}
                className={`cf-dd-option${i === active ? " is-active" : ""}${selected ? " is-selected" : ""}`}
                onPointerEnter={() => setActive(i)}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(i)}
              >
                <span>{goal}</span>
                {selected && <Check aria-hidden="true" className="cf-dd-check" />}
              </li>
            );
          })}
        </ul>
      )}
      <style>{`
        .cf-dd { position: relative; width: 100%; }
        .cf-dd-trigger {
          display: flex;
          align-items: center;
          text-align: left;
          cursor: pointer;
          transition: border-color 200ms ease;
        }
        .cf-dd-trigger.is-empty { color: #a1a1aa; }
        .cf-dd.is-open .cf-dd-trigger { border-color: #27272a; }
        .cf-dd-value {
          flex: 1;
          min-width: 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cf-dd-chevron { transition: transform 250ms cubic-bezier(0.22, 1, 0.36, 1); }
        .cf-dd.is-open .cf-dd-chevron { transform: rotate(180deg); }
        .cf-dd-list {
          position: absolute;
          z-index: 30;
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          margin: 0;
          padding: 6px;
          list-style: none;
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #e4e4e7;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1), 0 24px 48px -12px rgba(0, 0, 0, 0.18);
          transform-origin: top center;
          animation: cf-dd-in 220ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes cf-dd-in {
          from { opacity: 0; transform: translateY(-6px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .cf-dd-option {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 11px 12px;
          border-radius: 10px;
          cursor: pointer;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 14px;
          line-height: 20px;
          letter-spacing: -0.28px;
          color: #3f3f46;
          transition: background-color 150ms ease, color 150ms ease;
        }
        .cf-dd-option.is-active { background: #f4f4f5; color: #09090b; }
        .cf-dd-option.is-selected { color: #09090b; font-weight: 500; }
        .cf-dd-check { width: 16px; height: 16px; flex-shrink: 0; color: #09090b; stroke-width: 2; }
        @media (prefers-reduced-motion: reduce) {
          .cf-dd-list { animation: none; }
          .cf-dd-chevron { transition: none; }
        }
      `}</style>
    </div>
  );
}
