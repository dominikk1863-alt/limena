import { BpmnModdle, type ModdleElement } from 'bpmn-moddle';

export interface BpmnFile {
  definitions: ModdleElement;
  /** Problems the reader could work around. An empty list means nothing was skipped. */
  warnings: string[];
}

/** Reads a .bpmn file. Rejects when the text is not BPMN 2.0 XML. */
export async function readBpmn(xml: string): Promise<BpmnFile> {
  const { rootElement, warnings } = await new BpmnModdle().fromXML(xml);
  return { definitions: rootElement, warnings: warnings.map(({ message }) => message) };
}

export async function writeBpmn(definitions: ModdleElement): Promise<string> {
  const { xml } = await new BpmnModdle().toXML(definitions, { format: true });
  return xml;
}
