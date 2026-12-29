# React + Vite

## Contact form EmailJS setup

The Contact form sends messages through EmailJS and intentionally shows an error—not a fake success—until its configuration is present.

1. Create an EmailJS email service connected to your sending provider.
2. Create an EmailJS template with these variables: `from_name`, `from_email`, `reply_to`, `subject`, and `message`.
3. Set the template's **To Email** recipient to `akashkumar20201120@gmail.com`.
4. Copy `.env.example` to `.env` and replace the placeholder values with your EmailJS **Service ID**, **Template ID**, and **Public Key**:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Restart the Vite dev server after changing `.env`. Do not add a private/server API key to frontend code or commit the `.env` file.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
