// Contact form: checks the fields, then sends them to FormSubmit without leaving the page.
// The address lives in the form's action attribute; without this script the form posts there directly.
(function () {
    'use strict';

    const form = document.getElementById('contact-form');
    if (!form) return;
    const status = document.getElementById('contact-form-status');
    const button = document.getElementById('contact-form-submit');
    const fields = [...form.querySelectorAll('.contact-form__field input, .contact-form__field textarea')];

    // We show our own messages next to each field. Without this script the browser shows its own.
    form.noValidate = true;

    // The rules are the HTML attributes. Checked on trimmed text, because the browser counts spaces as "filled in".
    function problem(el) {
        const value = el.value.trim();
        if (el.required && !value) return 'Please fill this in.';
        if (value.length < el.minLength) return `Please enter at least ${el.minLength} characters.`;
        if (el.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email address.';
        return '';
    }

    function showError(el, message) {
        el.closest('.contact-form__field').classList.toggle('contact-form__field--error', Boolean(message));
        el.setAttribute('aria-invalid', String(Boolean(message)));
        const error = document.getElementById(`${el.id}-error`);
        if (!error) return;
        error.textContent = message;
        error.hidden = !message;
        if (message) el.setAttribute('aria-describedby', error.id);
        else el.removeAttribute('aria-describedby');
    }

    function showStatus(message, type) {
        status.textContent = message;
        status.hidden = !message;
        status.className = `contact-form__status${type ? ` contact-form__status--${type}` : ''}`;
    }

    fields.forEach((el) => el.addEventListener('input', () => {
        showError(el, '');
        showStatus('');
    }));

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        showStatus('');
        if (form.elements._honey.value) return; // hidden field: only bots fill it

        const problems = fields.map(problem);
        fields.forEach((el, i) => showError(el, problems[i]));
        const firstBad = fields[problems.findIndex(Boolean)];
        if (firstBad) {
            showStatus('Please fix the highlighted fields.', 'error');
            firstBad.focus();
            return;
        }

        const data = new FormData(form);
        fields.forEach((el) => data.set(el.name, el.value.trim() || 'Not provided'));
        data.set('_captcha', 'false'); // a background request cannot show FormSubmit's captcha page

        const label = button.textContent;
        button.disabled = true;
        button.textContent = 'Sending…';
        try {
            const response = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: data,
            });
            const reply = await response.json().catch(() => ({}));
            // FormSubmit answers HTTP 200 with success as the string "true" or "false".
            if (!response.ok || String(reply.success) !== 'true') throw new Error(reply.message);
            form.reset();
            showStatus("Thanks! Your message was sent. We'll get back to you soon.", 'success');
        } catch (error) {
            showStatus('Something went wrong. Please call us at (501) 732-9535.', 'error');
        } finally {
            button.disabled = false;
            button.textContent = label;
        }
    });
}());
