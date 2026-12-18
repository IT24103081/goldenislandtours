import { createContext, useContext, useState } from 'react';

const Sending = createContext(false);

// Status box styles, in the order the original script set them.
const STATUS_STYLE = {
  marginTop: '1rem',
  padding: '0.85rem 1rem',
  borderRadius: '8px',
  fontWeight: '600',
  fontSize: '0.95rem',
};
const SUCCESS_STYLE = { backgroundColor: '#e6f7ec', border: '1px solid #1f9d55', color: '#166534' };
const ERROR_STYLE = { backgroundColor: '#fde8e8', border: '1px solid #e53e3e', color: '#9b1c1c' };

// Submit button that reads SENDING... and is disabled while the form posts.
export function SubmitButton({ children, ...props }) {
  const sending = useContext(Sending);
  return (
    <button type="submit" disabled={sending} {...props}>
      {sending ? 'SENDING...' : children}
    </button>
  );
}

// Posts to Web3Forms without leaving the page and shows the result under the form.
// `validate(form, setFormStatus)` runs first and stops the submit by returning false.
export default function Web3Form({ id, validate, children }) {
  const [status, setStatus] = useState(null);
  const [sending, setSending] = useState(false);
  const setFormStatus = (isSuccess, message) => setStatus({ isSuccess, message });

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (validate && !validate(form, setFormStatus)) return;

    setSending(true);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json',
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error((data && data.message) || 'Form submission failed.');
      }

      setFormStatus(true, 'Thank you! Your message has been sent successfully.');
      form.reset();
    } catch (error) {
      setFormStatus(false, 'Submission failed. Please try again in a moment.');
      console.error('Web3Forms submission error:', error);
    } finally {
      setSending(false);
    }
  };

  return (
    <form id={id} action="https://api.web3forms.com/submit" method="POST" onSubmit={onSubmit}>
      <input type="hidden" name="access_key" defaultValue={import.meta.env.VITE_WEB3FORMS_ACCESS_KEY} />
      <Sending.Provider value={sending}>{children}</Sending.Provider>
      {status && (
        <div
          className="form-submit-status"
          aria-live="polite"
          style={{ ...STATUS_STYLE, ...(status.isSuccess ? SUCCESS_STYLE : ERROR_STYLE) }}
        >
          {status.message}
        </div>
      )}
    </form>
  );
}
