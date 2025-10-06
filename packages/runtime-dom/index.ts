import {
  type CreateAppFunction,
  createAppAPI,
  createRenderer,
} from '../runtime-core'
import { nodeOps } from './nodeOps'

const { render } = createRenderer(nodeOps)
const _createApp = createAppAPI(render) 

export const createApp = ((...args) => {
  const app = _createApp(...args)
  const { mount } = app
  app.mount = (selector: string) => {
    console.log(selector);
    
    const container = document.querySelector(selector)
    console.log(container);
    
    if (!container) return 
    mount(container)
  }
  return app
}) as CreateAppFunction<Element>