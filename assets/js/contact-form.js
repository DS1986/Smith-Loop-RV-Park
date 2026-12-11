/**
 * ContactForm — validation and email delivery for static-site contact forms.
 *
 * Usage:
 *   1. Set options in contact-form.config.js (especially recipientEmail).
 *   2. Load config, then this script, before </body>.
 *   3. Form auto-initializes on DOMContentLoaded when ContactFormConfig is present.
 */
(function (global) {
    'use strict';

    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const PHONE_PATTERN = /^[+]?[\d\s().-]{7,}$/;

    const defaultRules = {
        required(value) {
            return String(value || '').trim().length > 0;
        },
        email(value) {
            const trimmed = String(value || '').trim();
            return trimmed.length > 0 && EMAIL_PATTERN.test(trimmed);
        },
        phone(value) {
            const trimmed = String(value || '').trim();
            if (!trimmed) return true;
            const digits = trimmed.replace(/\D/g, '');
            return PHONE_PATTERN.test(trimmed) && digits.length >= 7;
        },
        minLength(value, min) {
            return String(value || '').trim().length >= Number(min);
        },
    };

    function parseRule(rule) {
        const [name, param] = rule.split(':');
        return { name, param };
    }

    function interpolate(template, vars) {
        return String(template || '').replace(/\{(\w+)\}/g, (_, key) => vars[key] ?? '');
    }

    class ContactFormValidator {
        constructor(fieldDefs) {
            this.fieldDefs = fieldDefs;
        }

        validate(form, fieldElements) {
            const errors = {};
            let firstInvalid = null;

            this.fieldDefs.forEach((def) => {
                const el = fieldElements.get(def.key);
                if (!el) return;

                const raw = el.value;
                const trimmed = String(raw || '').trim();
                const isEmpty = trimmed.length === 0;

                if (def.optional && isEmpty) {
                    errors[def.key] = '';
                    return;
                }

                for (const rule of def.rules || []) {
                    const { name, param } = parseRule(rule);
                    const validator = defaultRules[name];

                    if (!validator) continue;

                    const valid = name === 'minLength'
                        ? validator(raw, param)
                        : validator(raw);

                    if (!valid) {
                        const message = def.errors?.[name]
                            || def.errors?.[rule]
                            || 'This field is invalid.';
                        errors[def.key] = message;
                        if (!firstInvalid) firstInvalid = el;
                        break;
                    }
                }

                if (!errors[def.key]) {
                    errors[def.key] = '';
                }
            });

            return { valid: !Object.values(errors).some(Boolean), errors, firstInvalid };
        }
    }

    class FormSubmitMailer {
        constructor(config) {
            this.recipientEmail = config.recipientEmail;
            this.subject = config.subject;
            this.mailer = config.mailer || {};
        }

        async send(payload) {
            const endpoint = this.mailer.endpoint || 'https://formsubmit.co/ajax';
            const formData = new FormData();

            Object.entries(payload).forEach(([key, value]) => {
                formData.append(key, value);
            });

            formData.append('_subject', this.subject);
            formData.append('_template', this.mailer.template || 'table');
            formData.append('_captcha', String(this.mailer.captcha ?? false));

            const url = `${endpoint}/${encodeURIComponent(this.recipientEmail)}`;
            const response = await fetch(url, {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: formData,
            });

            if (!response.ok) {
                throw new Error(`Mailer responded with ${response.status}`);
            }

            const data = await response.json().catch(() => ({}));
            // FormSubmit answers HTTP 200 with success as the string "true" or "false".
            if (String(data.success) !== 'true') {
                throw new Error(data.message || 'Mailer rejected the submission');
            }

            return data;
        }
    }

    class ContactFormUI {
        constructor(form, config) {
            this.form = form;
            this.ui = config.ui || {};
            this.fieldDefs = config.fields || [];
            this.statusEl = document.querySelector(this.ui.statusSelector || '#contact-form-status');
            this.submitEl = document.querySelector(this.ui.submitSelector || '[type="submit"]');
            this.submitLabel = this.submitEl?.textContent?.trim() || 'Send';
        }

        getFieldWrapper(el) {
            const className = this.ui.fieldWrapperClass || 'contact-form__field';
            return el?.closest(`.${className}`);
        }

        getErrorEl(fieldEl) {
            if (!fieldEl?.id) return null;
            return document.getElementById(`${fieldEl.id}-error`);
        }

        setFieldError(fieldEl, message) {
            const wrapper = this.getFieldWrapper(fieldEl);
            const errorEl = this.getErrorEl(fieldEl);
            if (!fieldEl || !wrapper) return;

            const className = this.ui.fieldErrorClass || 'contact-form__field--error';
            wrapper.classList.toggle(className, Boolean(message));

            if (errorEl) {
                errorEl.textContent = message || '';
                errorEl.hidden = !message;
            }

            fieldEl.setAttribute('aria-invalid', message ? 'true' : 'false');
            if (message && errorEl?.id) {
                fieldEl.setAttribute('aria-describedby', errorEl.id);
            } else {
                fieldEl.removeAttribute('aria-describedby');
            }
        }

        clearAllFieldErrors(fieldElements) {
            this.fieldDefs.forEach((def) => {
                const el = fieldElements.get(def.key);
                if (el) this.setFieldError(el, '');
            });
        }

        applyFieldErrors(errors, fieldElements) {
            this.fieldDefs.forEach((def) => {
                const el = fieldElements.get(def.key);
                if (el) this.setFieldError(el, errors[def.key] || '');
            });
        }

        showStatus(message, type) {
            if (!this.statusEl) return;
            this.statusEl.textContent = message || '';
            this.statusEl.hidden = !message;

            const successClass = this.ui.statusSuccessClass || 'contact-form__status--success';
            const errorClass = this.ui.statusErrorClass || 'contact-form__status--error';
            this.statusEl.classList.remove(successClass, errorClass);

            if (type === 'success') this.statusEl.classList.add(successClass);
            if (type === 'error') this.statusEl.classList.add(errorClass);
        }

        setSubmitting(isSubmitting, sendingLabel) {
            if (!this.submitEl) return;
            this.submitEl.disabled = isSubmitting;
            this.submitEl.textContent = isSubmitting ? sendingLabel : this.submitLabel;
        }
    }

    class ContactForm {
        constructor(config) {
            if (!config?.recipientEmail) {
                throw new Error('ContactForm: recipientEmail is required in config.');
            }

            this.config = config;
            this.form = document.querySelector(config.formSelector);
            if (!this.form) return;

            this.validator = new ContactFormValidator(config.fields || []);
            this.mailer = new FormSubmitMailer(config);
            this.ui = new ContactFormUI(this.form, config);
            this.fieldElements = this.resolveFields();
            this.honeypotEl = config.honeypot?.selector
                ? document.querySelector(config.honeypot.selector)
                : null;

            this.bindEvents();
        }

        resolveFields() {
            const map = new Map();
            (this.config.fields || []).forEach((def) => {
                const el = document.querySelector(def.selector);
                if (el) map.set(def.key, el);
            });
            return map;
        }

        buildPayload() {
            const payload = {};
            (this.config.fields || []).forEach((def) => {
                const el = this.fieldElements.get(def.key);
                if (!el) return;
                const trimmed = String(el.value || '').trim();
                payload[def.key] = trimmed || (def.emptyValue ?? '');
            });
            return payload;
        }

        bindEvents() {
            this.form.addEventListener('submit', (event) => this.handleSubmit(event));

            this.form.querySelectorAll('input, textarea, select').forEach((input) => {
                input.addEventListener('input', () => {
                    const def = (this.config.fields || []).find((f) => {
                        const el = this.fieldElements.get(f.key);
                        return el === input;
                    });
                    if (def) {
                        this.ui.setFieldError(input, '');
                    }
                    this.ui.showStatus('', null);
                });
            });
        }

        async handleSubmit(event) {
            event.preventDefault();
            const messages = this.config.messages || {};

            this.ui.showStatus('', null);
            this.ui.clearAllFieldErrors(this.fieldElements);

            if (this.honeypotEl?.value) {
                return;
            }

            const { valid, errors, firstInvalid } = this.validator.validate(
                this.form,
                this.fieldElements,
            );

            if (!valid) {
                this.ui.applyFieldErrors(errors, this.fieldElements);
                this.ui.showStatus(messages.fixFields || 'Please fix the highlighted fields.', 'error');
                firstInvalid?.focus();
                return;
            }

            this.ui.setSubmitting(true, messages.sending || 'Sending…');

            try {
                await this.mailer.send(this.buildPayload());
                this.form.reset();
                this.ui.showStatus(messages.success || 'Message sent.', 'success');
            } catch (error) {
                const sendError = interpolate(messages.sendError || 'Send failed.', {
                    phone: this.config.fallbackPhone || '',
                });
                this.ui.showStatus(sendError, 'error');
            } finally {
                this.ui.setSubmitting(false, messages.sending || 'Sending…');
            }
        }

        static init(config) {
            if (!config) {
                console.warn('ContactForm: no config provided.');
                return null;
            }
            return new ContactForm(config);
        }
    }

    global.ContactForm = ContactForm;
}(typeof window !== 'undefined' ? window : globalThis));

function bootContactForm() {
    if (window.ContactFormConfig) {
        ContactForm.init(window.ContactFormConfig);
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootContactForm);
} else {
    bootContactForm();
}
