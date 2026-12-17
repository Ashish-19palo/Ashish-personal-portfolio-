import { useState } from 'react';
import { Send } from 'lucide-react';
import { profile } from '../data/profile.js';

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Your email', type: 'email', autoComplete: 'email' },
  { name: 'message', label: 'Message', multiline: true },
];
const empty = { name: '', email: '', message: '' };

function validate({ name, email, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) errors.email = 'Enter a valid email, like name@example.com.';
  if (message.trim().length < 10) errors.message = 'Write at least 10 characters.';
  return errors;
}

/** No server needed: a valid form opens the visitor's email app with the message filled in. */
export default function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(false);

  const change = ({ target }) => {
    const next = { ...values, [target.name]: target.value };
    setValues(next);
    setOpened(false);
    if (errors[target.name]) setErrors((old) => ({ ...old, [target.name]: validate(next)[target.name] }));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = fields.find(({ name }) => found[name]);
    if (first) {
      document.getElementById(`contact-${first.name}`)?.focus();
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`);
    const body = encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form className="card form" onSubmit={submit} noValidate>
      {fields.map(({ name, label, multiline, ...rest }) => {
        const Field = multiline ? 'textarea' : 'input';
        const id = `contact-${name}`;
        return (
          <div className="field" key={name}>
            <label htmlFor={id}>{label}</label>
            <Field
              id={id}
              name={name}
              value={values[name]}
              onChange={change}
              rows={multiline ? 5 : undefined}
              required
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `${id}-error` : undefined}
              {...rest}
            />
            {errors[name] && <p className="error" id={`${id}-error`}>{errors[name]}</p>}
          </div>
        );
      })}
      <button className="btn btn-primary" type="submit">Write email <Send size={18} aria-hidden="true" /></button>
      <p className="form-note" role="status">
        {opened
          ? `Your email app should now be open with the message ready to send. If it isn't, write to ${profile.email}.`
          : 'This opens your email app with the message filled in.'}
      </p>
    </form>
  );
}
