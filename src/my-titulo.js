import { LitElement, css, html } from 'lit'
import { unsafeStatic, html as staticHtml } from 'lit/static-html.js'
import './my-tooltip.js'

const VALID_TAGS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']

export class MyTitulo extends LitElement {
  static get properties() {
    return {
      tag: { type: String, reflect: true },
    }
  }

  constructor() {
    super()
    this.tag = 'h1'
  }

  _safeTag() {
    return VALID_TAGS.includes(this.tag) ? this.tag : 'h1'
  }

  render() {
    const tag = unsafeStatic(this._safeTag())
    return staticHtml`
      <my-tooltip horizontal-placement="center" vertical-placement="top">
        <${tag} slot="invoker" class="titulo">
          <slot></slot>
        </${tag}>
        <span slot="content">Tienes una nueva sección</span>
      </my-tooltip>
    `
  }

  static get styles() {
    return css`
      :host {
        display: block;
      }

      .titulo {
        margin: 0;
        padding: 0;
        cursor: pointer;
        background: linear-gradient(90deg, #6c63ff, #f64f59);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-shadow: none;
        filter: drop-shadow(0 2px 8px rgba(108, 99, 255, 0.35));
        transition: filter 0.2s;
        display: inline-block;
      }

      .titulo:hover {
        filter: drop-shadow(0 4px 16px rgba(108, 99, 255, 0.6));
      }

      h1.titulo { font-size: 2.4rem; }
      h2.titulo { font-size: 2rem; }
      h3.titulo { font-size: 1.6rem; }
      h4.titulo { font-size: 1.3rem; }
      h5.titulo { font-size: 1.1rem; }
      h6.titulo { font-size: 0.95rem; }
    `
  }
}

window.customElements.define('my-titulo', MyTitulo)
