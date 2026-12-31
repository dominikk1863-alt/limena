// bpmn-moddle ships types for the BPMN meta-model, but not for its entry point.
declare module 'bpmn-moddle' {
  export interface ModdleElement {
    readonly $type: string;
    get(property: string): unknown;
    set(property: string, value: unknown): void;
  }

  export interface ModdleWarning {
    message: string;
  }

  export class BpmnModdle {
    fromXML(xml: string): Promise<{ rootElement: ModdleElement; warnings: ModdleWarning[] }>;
    toXML(element: ModdleElement, options?: { format?: boolean }): Promise<{ xml: string }>;
  }
}
