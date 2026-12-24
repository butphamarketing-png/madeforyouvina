import { useState } from "react";
import { copy } from "./copy.js";
import { useLang } from "./lang.jsx";
import { saveLead } from "./supabase.js";

const trackValues = ["Du học Hàn Quốc", "Du học Nhật Bản", "Học tiếng", "Cao đẳng", "Đại học", "SIM KT"];

function digits(value) {
  return value.replace(/\D/g, "");
}

export default function ConsultForm() {
  const { lang } = useLang();
  const f = copy[lang].form;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [track, setTrack] = useState("");
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState("");

  function update(key, value) {
    if (key === "name") setName(value);
    if (key === "phone") setPhone(value);
    if (key === "email") setEmail(value);
    if (key === "track") setTrack(value);
    if (key === "note") setNote(value);
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  async function submit(event) {
    event.preventDefault();
    const next = {};
    if (!name.trim()) next.name = f.errName;
    if (digits(phone).length < 9) next.phone = f.errPhone;
    if (email.trim() && !email.includes("@")) next.email = f.errEmail;
    if (!track) next.track = f.errTrack;
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length || sending) return;
    setSending(true);
    try {
      await saveLead({ name, phone, email, track, note });
      setSent(true);
    } catch {
      setFormError(f.errSend);
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="sent" role="status">
        <p>{f.sent}</p>
        <button
          type="button"
          className="btn btn-line"
          onClick={() => {
            setName("");
            setPhone("");
            setEmail("");
            setTrack("");
            setNote("");
            setErrors({});
            setFormError("");
            setSent(false);
          }}
        >
          {f.another}
        </button>
      </div>
    );
  }

  return (
    <form className="form consult-form" onSubmit={submit} noValidate>
      <h3>{f.heading}</h3>
      <div className="form-row">
        <label>
          {f.name}
          <input
            value={name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
            placeholder={f.namePh}
            aria-invalid={errors.name ? "true" : "false"}
          />
          {errors.name ? <span className="error">{errors.name}</span> : null}
        </label>
        <label>
          {f.phone}
          <input
            value={phone}
            onChange={(event) => update("phone", event.target.value)}
            autoComplete="tel"
            inputMode="tel"
            placeholder={f.phonePh}
            aria-invalid={errors.phone ? "true" : "false"}
          />
          {errors.phone ? <span className="error">{errors.phone}</span> : null}
        </label>
      </div>
      <div className="form-row">
        <label>
          {f.email}
          <input
            value={email}
            onChange={(event) => update("email", event.target.value)}
            autoComplete="email"
            placeholder={f.emailPh}
            aria-invalid={errors.email ? "true" : "false"}
          />
          {errors.email ? <span className="error">{errors.email}</span> : null}
        </label>
        <label>
          {f.track}
          <select
            value={track}
            onChange={(event) => update("track", event.target.value)}
            aria-invalid={errors.track ? "true" : "false"}
          >
            <option value="">{f.choose}</option>
            {trackValues.map((item) => (
              <option key={item} value={item}>{f.tracks[item]}</option>
            ))}
          </select>
          {errors.track ? <span className="error">{errors.track}</span> : null}
        </label>
      </div>
      <label>
        {f.note}
        <textarea
          value={note}
          onChange={(event) => update("note", event.target.value)}
          rows={3}
          placeholder={f.notePh}
        />
      </label>
      {formError ? <span className="error">{formError}</span> : null}
      <button className="btn btn-red" type="submit" disabled={sending}>
        {sending ? f.sending : f.submit}
      </button>
    </form>
  );
}
