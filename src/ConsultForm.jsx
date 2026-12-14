import { useState } from "react";
import { saveLead } from "./supabase.js";

const tracks = ["Học tiếng", "Cao đẳng", "Đại học"];

function digits(value) {
  return value.replace(/\D/g, "");
}

export default function ConsultForm() {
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
    if (!name.trim()) next.name = "Nhập họ tên để công ty liên hệ.";
    if (digits(phone).length < 9) next.phone = "Nhập số điện thoại để công ty gọi lại.";
    if (email.trim() && !email.includes("@")) next.email = "Nhập email đúng định dạng, hoặc để trống.";
    if (!track) next.track = "Chọn mong muốn du học của bạn.";
    setErrors(next);
    setFormError("");
    if (Object.keys(next).length || sending) return;
    setSending(true);
    try {
      await saveLead({ name, phone, email, track, note });
      setSent(true);
    } catch {
      setFormError("Chưa gửi được. Vui lòng gọi 0928 188 811 hoặc thử lại.");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="sent" role="status">
        <p>Đã nhận thông tin.</p>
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
          Nhập hồ sơ khác
        </button>
      </div>
    );
  }

  return (
    <form className="form consult-form" onSubmit={submit} noValidate>
      <h3>Đăng ký nhận tư vấn ngay</h3>
      <div className="form-row">
        <label>
          Họ và tên *
          <input
            value={name}
            onChange={(event) => update("name", event.target.value)}
            autoComplete="name"
            placeholder="Nguyễn Văn An"
            aria-invalid={errors.name ? "true" : "false"}
          />
          {errors.name ? <span className="error">{errors.name}</span> : null}
        </label>
        <label>
          Số điện thoại *
          <input
            value={phone}
            onChange={(event) => update("phone", event.target.value)}
            autoComplete="tel"
            inputMode="tel"
            placeholder="0912 345 678"
            aria-invalid={errors.phone ? "true" : "false"}
          />
          {errors.phone ? <span className="error">{errors.phone}</span> : null}
        </label>
      </div>
      <div className="form-row">
        <label>
          Email
          <input
            value={email}
            onChange={(event) => update("email", event.target.value)}
            autoComplete="email"
            placeholder="ban@email.com"
            aria-invalid={errors.email ? "true" : "false"}
          />
          {errors.email ? <span className="error">{errors.email}</span> : null}
        </label>
        <label>
          Mong muốn du học *
          <select
            value={track}
            onChange={(event) => update("track", event.target.value)}
            aria-invalid={errors.track ? "true" : "false"}
          >
            <option value="">Chọn mong muốn</option>
            {tracks.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
          {errors.track ? <span className="error">{errors.track}</span> : null}
        </label>
      </div>
      <label>
        Nhu cầu của bạn (nếu có)
        <textarea
          value={note}
          onChange={(event) => update("note", event.target.value)}
          rows={3}
          placeholder="Ngành học, kỳ nhập học, ngân sách"
        />
      </label>
      {formError ? <span className="error">{formError}</span> : null}
      <button className="btn btn-red" type="submit" disabled={sending}>
        {sending ? "Đang gửi…" : "Gửi yêu cầu tư vấn"}
      </button>
    </form>
  );
}
