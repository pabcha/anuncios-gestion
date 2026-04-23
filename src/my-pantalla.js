import { LitElement, css, html } from 'lit'
import './my-titulo.js'

const STORAGE_KEY = 'firstViewTooltipDefault'

export class MyPantalla extends LitElement {
  static get properties() {
    return {
      titulo: { type: String },
      tag: { type: String },
      _showTooltip: { state: true },
    }
  }

  constructor() {
    super()
    this.titulo = ''
    this.tag = 'h1'
    if (localStorage.getItem(STORAGE_KEY) === null) {
      localStorage.setItem(STORAGE_KEY, 'false')
    }
    this._showTooltip = true
  }

  _handleEditar() {
    localStorage.setItem(STORAGE_KEY, 'true')
    const elem = this.shadowRoot.querySelector('my-tooltip')
    if (elem) {
      elem.opened = false
      elem.avoidClick = true
    }
  }

  get renderTooltip() {
    const tooltipState = localStorage.getItem(STORAGE_KEY)
    const isOpen = tooltipState === 'false'
    return html`
      <my-tooltip horizontal-placement="left" vertical-placement="bottom" ?opened=${isOpen}>
        <button id="btn" slot="invoker" @click=${this._handleEditar}>Editar</button>
        <span slot="content">Tienes nuevas acciones disponibles.</span>
      </my-tooltip>
    `
  }

  render() {
    return html`
      <div class="panel">
        ${this.titulo
          ? html`<my-titulo tag=${this.tag}>${this.titulo}</my-titulo>`
          : ''}
        <div class="content">
          <p>Este es el contenido del panel. El título de arriba tiene un tooltip incorporado.</p>
          ${this.renderTooltip}
        </div>
      </div>
    `
  }

  static get styles() {
    return css`
      :host {
        display: block;
      }

      .panel {
        background: linear-gradient(145deg, #1e1e2e, #2a2a40);
        border: 1px solid rgba(108, 99, 255, 0.3);
        border-radius: 16px;
        padding: 2rem 2.5rem;
        box-shadow:
          0 8px 32px rgba(108, 99, 255, 0.3),
          0 2px 8px rgba(0, 0, 0, 0.4),
          inset 0 1px 0 rgba(255, 255, 255, 0.07);
      }

      .content {
        margin-top: 1.25rem;
        color: rgba(255, 255, 255, 0.82);
        font-size: 0.97rem;
        line-height: 1.6;
      }

      @media (prefers-color-scheme: light) {
        .panel {
          background: linear-gradient(145deg, #f0eeff, #fff);
          border-color: rgba(108, 99, 255, 0.2);
          box-shadow:
            0 8px 32px rgba(108, 99, 255, 0.18),
            0 2px 8px rgba(0, 0, 0, 0.08);
        }

        .content {
          color: #2a2a40;
        }
      }
    `
  }
}

window.customElements.define('my-pantalla', MyPantalla)
