import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useApp } from "../../state/AppContext";
import {
  askRemoteNoah,
  remoteNoahConfigured,
  type NoahContext,
  type NoahHistoryMessage,
  type NoahMode,
  type NoahTutorResponse
} from "../../services/noahRemote";
import { NoahMarkdown } from "./NoahMarkdown";
import {
  NOAH_AI_NOTICE,
  NOAH_CONSENT_PARAGRAPHS,
  NOAH_CRISIS_LINE,
  hasNoahConsent,
  noahOriginLabel,
  revokeNoahConsent,
  saveNoahConsent
} from "./noahConsent";

export interface NoahTutorTrigger {
  id: string;
  mode: NoahMode;
  question: string;
  context?: NoahContext;
  autoSend?: boolean;
  reason?: "incorrect" | "hint" | "correct";
}

interface NoahTutorProps {
  context: NoahContext;
  initialMode?: NoahMode;
  label?: string;
  inline?: boolean;
  contextKey?: string;
  trigger?: NoahTutorTrigger;
  onContinueLesson?: () => void;
}

interface TutorMessage extends NoahHistoryMessage {
  id: string;
  provider?: NoahTutorResponse["provider"];
  kind?: NoahTutorResponse["kind"];
}

interface PendingQuestion {
  question: string;
  mode: NoahMode;
  context?: NoahContext;
}

const ACTIONS: { mode: NoahMode; label: string; prompt: string }[] = [
  {
    mode: "explain",
    label: "Explique de outra forma",
    prompt: "Explique este ponto por outro caminho, com clareza e sem inventar informações."
  },
  {
    mode: "deepen",
    label: "Mostre o contexto bíblico",
    prompt: "Mostre o contexto bíblico e literário desta questão, citando apenas referências verificáveis."
  },
  {
    mode: "example",
    label: "Dê um exemplo",
    prompt: "Dê um exemplo didático coerente com o texto e explique o vínculo com a questão."
  },
  {
    mode: "practice",
    label: "O que devo revisar?",
    prompt: "Com base apenas no meu perfil pedagógico autorizado, indique uma prioridade de revisão e explique por quê. Não altere XP ou progresso."
  },
  {
    mode: "ask",
    label: "Tenho uma dúvida",
    prompt: ""
  }
];

const createId = () => crypto.randomUUID?.() ?? String(Date.now() + Math.random());

export function NoahTutor({
  context,
  initialMode = "ask",
  label = "Perguntar ao Noah",
  inline = false,
  contextKey,
  trigger,
  onContinueLesson
}: NoahTutorProps) {
  const { state, dispatch } = useApp();
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [mode, setMode] = useState<NoahMode>(initialMode);
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string>();
  const [activeContext, setActiveContext] = useState(context);
  const endRef = useRef<HTMLDivElement>(null);
  const sessionIdRef = useRef(createId());
  const handledTriggerRef = useRef<string | undefined>(undefined);
  // Nada é enviado aos provedores antes do consentimento (guardado só neste dispositivo).
  const [consented, setConsented] = useState(() => hasNoahConsent());
  const pendingRef = useRef<PendingQuestion | undefined>(undefined);
  const configured = remoteNoahConfigured();

  useEffect(() => {
    setActiveContext(context);
  }, [context]);

  useEffect(() => {
    sessionIdRef.current = createId();
    handledTriggerRef.current = undefined;
    setMessages([]);
    setError(undefined);
    setDraft("");
    setOpen(false);
  }, [contextKey]);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const sendQuestion = useCallback(
    async (question: string, nextMode: NoahMode, overrideContext?: NoahContext) => {
      if (!question.trim() || sending) return;
      if (!consented) {
        pendingRef.current = { question, mode: nextMode, context: overrideContext };
        setDraft(question.trim());
        setMode(nextMode);
        return;
      }
      const cleanQuestion = question.trim();
      const requestContext = overrideContext ?? activeContext;
      const user: TutorMessage = { id: createId(), role: "user", content: cleanQuestion };
      const history = messages.map(({ role, content }) => ({ role, content }));
      setMessages((items) => [...items, user]);
      setDraft("");
      setMode(nextMode);
      setSending(true);
      setError(undefined);
      try {
        const response = await askRemoteNoah({
          question: cleanQuestion,
          mode: nextMode,
          level: state.profile.knowledgeLevel,
          context: requestContext,
          history,
          sessionId: sessionIdRef.current
        });
        setMessages((items) => [
          ...items,
          {
            id: createId(),
            role: "assistant",
            content: response.answer,
            provider: response.provider,
            kind: response.kind
          }
        ]);
        dispatch({
          type: "PROMPT",
          promptType:
            requestContext.area === "formation"
              ? "pastoral"
              : requestContext.area === "greek"
                ? "greek-tutor"
                : "noah-tutor"
        });
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "Noah está indisponível agora.");
      } finally {
        setSending(false);
      }
    },
    [activeContext, consented, dispatch, messages, sending, state.profile.knowledgeLevel]
  );

  const acceptConsent = () => {
    saveNoahConsent();
    setConsented(true);
  };

  // Depois do aceite, envia a pergunta que aguardava (por exemplo, um gatilho automático).
  useEffect(() => {
    if (!consented || !pendingRef.current) return;
    const pending = pendingRef.current;
    pendingRef.current = undefined;
    void sendQuestion(pending.question, pending.mode, pending.context);
  }, [consented, sendQuestion]);

  const declineConsent = () => {
    pendingRef.current = undefined;
    setDraft("");
    setOpen(false);
  };

  const withdrawConsent = () => {
    revokeNoahConsent();
    pendingRef.current = undefined;
    setConsented(false);
  };

  useEffect(() => {
    if (!trigger || handledTriggerRef.current === trigger.id) return;
    handledTriggerRef.current = trigger.id;
    const nextContext = trigger.context ?? context;
    setActiveContext(nextContext);
    setMode(trigger.mode);
    setOpen(true);
    if (trigger.reason === "incorrect") {
      setMessages([
        {
          id: createId(),
          role: "assistant",
          content: "Vamos entender essa questão?"
        }
      ]);
    }
    if (trigger.autoSend !== false) void sendQuestion(trigger.question, trigger.mode, nextContext);
  }, [context, sendQuestion, trigger]);

  const openWith = (nextMode: NoahMode, prompt?: string) => {
    setMode(nextMode);
    if (prompt) setDraft(prompt);
    setOpen(true);
  };

  const endConversation = () => {
    setOpen(false);
    setMessages([]);
    setError(undefined);
    setDraft("");
    sessionIdRef.current = createId();
  };

  return (
    <>
      {inline ? (
        <button className="noah-tutor-inline" type="button" onClick={() => openWith(initialMode)}>
          <span aria-hidden="true">N</span>
          {label}
        </button>
      ) : (
        <button
          className={"noah-tutor-fab " + (open ? "is-open" : "")}
          type="button"
          aria-label={open ? "Minimizar Professor Noah" : label}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true">N</span>
          <span>{open ? "Minimizar" : label}</span>
        </button>
      )}

      {open && (
        <aside
          className={"noah-tutor-panel " + (trigger?.reason ? "contextual " + trigger.reason : "")}
          role="dialog"
          aria-modal="false"
          aria-labelledby={titleId}
        >
          <header>
            <div>
              <span className="noah-tutor-avatar" aria-hidden="true">N</span>
              <div>
                <p className="eyebrow">Tutor bíblico com inteligência artificial</p>
                <h2 id={titleId}>Professor Noah</h2>
              </div>
            </div>
            <div className="noah-tutor-window-actions">
              <button
                className="icon-button"
                type="button"
                aria-label="Minimizar conversa"
                onClick={() => setOpen(false)}
              >
                −
              </button>
              <button
                className="icon-button"
                type="button"
                aria-label="Encerrar conversa"
                onClick={endConversation}
              >
                ×
              </button>
            </div>
          </header>

          <div className="noah-context-chip">
            <strong>{activeContext.title}</strong>
            {activeContext.reference && <span>{activeContext.reference}</span>}
          </div>

          <p className="noah-ai-notice" role="note">
            {NOAH_AI_NOTICE} <strong>{NOAH_CRISIS_LINE}</strong>
            {consented && (
              <>
                {" "}
                <button type="button" className="noah-consent-withdraw" onClick={withdrawConsent}>
                  Retirar consentimento
                </button>
              </>
            )}
          </p>

          <div className="noah-tutor-suggestions" aria-label="Ações rápidas">
            {ACTIONS.map((action) => (
              <button
                type="button"
                key={action.label}
                onClick={() => openWith(action.mode, action.prompt)}
              >
                {action.label}
              </button>
            ))}
            {activeContext.area === "formation" && (
              <button
                type="button"
                onClick={() =>
                  openWith(
                    "pastoral-interview",
                    "Conduza uma simulação de entrevista pastoral com uma pergunta por vez e feedback formativo, sem atribuir aprovação oficial."
                  )
                }
              >
                Simular entrevista
              </button>
            )}
          </div>

          {!consented && (
            <section className="noah-consent" aria-labelledby={titleId + "-consent"}>
              <h3 id={titleId + "-consent"}>Antes da primeira pergunta</h3>
              {NOAH_CONSENT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="noah-consent-actions">
                <button type="button" className="primary-button" onClick={acceptConsent}>
                  Concordo e quero usar o Noah
                </button>
                <button type="button" className="secondary-button" onClick={declineConsent}>
                  Agora não
                </button>
              </div>
            </section>
          )}

          {consented && (
          <section className="noah-tutor-history" aria-live="polite" aria-busy={sending}>
            {!messages.length && (
              <div className="noah-tutor-empty">
                <p>Posso oferecer uma pista, explicar o conteúdo ou ajudar você a raciocinar sobre um erro.</p>
                <small>
                  Antes da correção, não revelo o gabarito. Fontes insuficientes são identificadas com clareza.
                  Sou uma IA e posso errar: confira nas Escrituras e converse com sua liderança.
                </small>
              </div>
            )}
            {messages.map((message) => {
              const origin = noahOriginLabel(message.provider, message.kind);
              const safety = message.kind === "safety" || message.kind === "safety-ai";
              return (
              <article
                className={"noah-tutor-message " + message.role + (safety ? " safety" : "")}
                key={message.id}
              >
                <strong>{message.role === "assistant" ? (safety ? "Ajuda agora" : "Noah") : "Você"}</strong>
                {message.role === "assistant" ? (
                  <>
                    <NoahMarkdown>{message.content}</NoahMarkdown>
                    {origin && <small className="noah-provider">{origin}</small>}
                  </>
                ) : (
                  <p>{message.content}</p>
                )}
              </article>
              );
            })}
            {sending && (
              <div className="noah-tutor-thinking" role="status">
                <span />
                <span />
                <span /> Noah está preparando uma explicação…
              </div>
            )}
            <div ref={endRef} />
          </section>
          )}

          {error && (
            <div className="noah-tutor-error" role="alert">
              <p>{error}</p>
              {!configured && <small>O administrador ainda precisa conectar o serviço seguro do Noah.</small>}
            </div>
          )}

          {consented && (
          <form
            className="noah-tutor-form"
            onSubmit={(event) => {
              event.preventDefault();
              void sendQuestion(draft, mode);
            }}
          >
            <label htmlFor={titleId + "-question"}>Sua pergunta</label>
            <textarea
              id={titleId + "-question"}
              value={draft}
              maxLength={1200}
              rows={3}
              onChange={(event) => setDraft(event.target.value)}
              placeholder="O que você quer compreender?"
              disabled={sending}
            />
            <div>
              <small>{draft.length}/1200</small>
              <button className="primary-button" type="submit" disabled={sending || !draft.trim()}>
                Enviar
              </button>
            </div>
          </form>
          )}

          {onContinueLesson && (
            <button
              type="button"
              className="noah-continue-lesson"
              onClick={() => {
                setOpen(false);
                onContinueLesson();
              }}
            >
              Continuar lição
            </button>
          )}
        </aside>
      )}
    </>
  );
}
