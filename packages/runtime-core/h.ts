import { VNodeProps } from "./vnode";
import { VNode } from "./vnode";

export function h(
  type: string,
  props: VNodeProps,
  children: (VNode | string)[]
) {
  return{ type, props, children }
}