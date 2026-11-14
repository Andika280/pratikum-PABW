import './bootstrap';
import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

createInertiaApp({
    resolve: (name) => {
        if (name.includes('::')) {
            const [module, page] = name.split('::');
            const pages = import.meta.glob('../../Modules/*/resources/js/pages/**/*.jsx', { eager: true });
            return pages[`../../Modules/${module}/resources/js/pages/${page}.jsx`];
        }

        const pages = import.meta.glob('./pages/**/*.jsx', { eager: true });
        return pages[`./pages/${name}.jsx`];
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});