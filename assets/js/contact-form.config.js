/**
 * Contact form configuration — edit this file to set your recipient email and messages.
 */
window.ContactFormConfig = {
    /** Email address that receives form submissions (FormSubmit.co will ask you to verify once). */
    recipientEmail: 'smithloop1052@gmail.com',

    /** Subject line for incoming emails. */
    subject: 'Smith Loop RV Park — Website inquiry',

    /** CSS selector for the form element. */
    formSelector: '#contact-form',

    /** Shown in the send-error message when {phone} is used. */
    fallbackPhone: '(501) 732-9535',

    messages: {
        fixFields: 'Please fix the highlighted fields.',
        success: "Thanks! Your message was sent. We'll get back to you soon.",
        sendError: 'Something went wrong. Please call us at {phone}.',
        sending: 'Sending…',
        submit: 'Send Message',
    },

    /**
     * Field definitions: selector, validation rules, and payload key for the email body.
     * Rules: required | email | phone | minLength:N
     */
    fields: [
        {
            key: 'name',
            selector: '#contact-name',
            rules: ['required'],
            errors: {
                required: 'Please enter your name.',
            },
        },
        {
            key: 'email',
            selector: '#contact-email',
            rules: ['required', 'email'],
            errors: {
                required: 'Please enter your email address.',
                email: 'Please enter a valid email address.',
            },
        },
        {
            key: 'phone',
            selector: '#contact-phone',
            rules: ['phone'],
            optional: true,
            errors: {
                phone: 'Please enter a valid phone number.',
            },
            emptyValue: 'Not provided',
        },
        {
            key: 'message',
            selector: '#contact-message',
            rules: ['required', 'minLength:10'],
            errors: {
                required: 'Please enter a message.',
                minLength: 'Please enter at least 10 characters.',
            },
        },
    ],

    /** Honeypot field — bots that fill this are silently rejected. */
    honeypot: {
        selector: '#contact-website',
    },

    /** DOM hooks for status UI (ids must match your HTML). */
    ui: {
        statusSelector: '#contact-form-status',
        submitSelector: '#contact-form-submit',
        fieldWrapperClass: 'contact-form__field',
        fieldErrorClass: 'contact-form__field--error',
        statusSuccessClass: 'contact-form__status--success',
        statusErrorClass: 'contact-form__status--error',
    },

    /** Email delivery provider settings (FormSubmit.co — no backend required). */
    mailer: {
        provider: 'formsubmit',
        endpoint: 'https://formsubmit.co/ajax',
        template: 'table',
        captcha: false,
    },
};
