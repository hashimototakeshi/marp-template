import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  safelist: [
    'text-red-500',
    'bg-blue-300',
    '.text-xs',
   '.text-sm',
   '.text-base',
    '.text-lg',
    '.text-xl',
    '.text-2xl',
    '.text-3xl',
    '.text-4xl',
    '.text-5xl'
  ]}
)