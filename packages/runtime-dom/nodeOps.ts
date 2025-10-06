import { RendererOptions } from "../runtime-core/renderer";   

export const nodeOps: RendererOptions<Node> = {
  createElement(type) {
    return document.createElement(type);
  },
  createText(text) {
    return document.createTextNode(text);
  },
  
  setElementText(node, text) {
    node.textContent = text;
  },
  
  insert(child, parent, anchor = null) {
    parent.insertBefore(child, anchor);
  },
};