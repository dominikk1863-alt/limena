import 'i18next';
import type { Dictionary } from './pl.ts';

declare module 'i18next' {
  interface CustomTypeOptions {
    resources: { translation: Dictionary };
  }
}
