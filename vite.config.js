import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import fg from 'fast-glob';
import path from 'path'

const jsFiles = fg.sync('resources/js/pages/**/*.js');

export default defineConfig({
    plugins: [
        laravel({
            input: [
                'resources/css/auth.css',

                'resources/js/app.js',
                'resources/js/global.js',
                'resources/js/auth.js',
                ...jsFiles,
            ],
            refresh: true,
        }),
    ],
    resolve: {
        alias: {
            '@js': path.resolve(__dirname, 'resources/js'),
            '@libs': path.resolve(__dirname, 'public/assets/libs'),
        }
    }
});
