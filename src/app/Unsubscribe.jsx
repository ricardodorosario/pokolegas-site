import React, { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import logopokolegas from "../images/logo_pokolegas.png";
import { API_URL } from "../config/api";

const MIN_REASON = 5;

const MESSAGES = {
  rate: "Muitas tentativas em pouco tempo. Aguarde um instante e tente de novo.",
  network: "Não foi possível concluir o descadastro. Tente novamente.",
};

export default function Unsubscribe() {
  const [params] = useSearchParams();
  const token = params.get("t");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState(token ? "idle" : "invalid");
  const [error, setError] = useState("");
  const sending = useRef(false);

  const reasonValid = reason.trim().length >= MIN_REASON;

  async function confirm(e) {
    e.preventDefault();
    if (!reasonValid || sending.current) return;
    sending.current = true;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(`${API_URL}/publico/descadastro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, motivo: reason.trim() }),
      });
      if (res.ok) {
        setStatus("done");
      } else if (res.status === 400) {
        setStatus("invalid");
      } else {
        setError(res.status === 429 ? MESSAGES.rate : MESSAGES.network);
        setStatus("idle");
      }
    } catch {
      setError(MESSAGES.network);
      setStatus("idle");
    } finally {
      sending.current = false;
    }
  }

  let content;
  if (status === "done") {
    content = <p role='status'>Pronto! Você não receberá mais nossos comunicados por e-mail.</p>;
  } else if (status === "invalid") {
    content = <p role='alert'>Este link é inválido ou está incompleto.</p>;
  } else {
    content = (
      <form onSubmit={confirm}>
        <p>Para deixar de receber nossos comunicados por e-mail, conte-nos o motivo.</p>
        <label htmlFor='motivo'>Motivo</label>
        <textarea
          id='motivo'
          rows={4}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          disabled={status === "sending"}
        />
        {!reasonValid && (
          <small className='unsubscribe-hint'>
            Informe ao menos {MIN_REASON} caracteres.
          </small>
        )}
        {error && <p role='alert'>{error}</p>}
        <button type='submit' disabled={!reasonValid || status === "sending"}>
          Confirmar descadastro
        </button>
      </form>
    );
  }

  return (
    <div className='Unsubscribe'>
      <img src={logopokolegas} alt='Pokolegas' className='unsubscribe-logo' />
      <h1>Descadastrar e-mails</h1>
      {content}
    </div>
  );
}
