import { LitElement, css, html } from 'lit'
import './my-titulo.js'

const STORAGE_KEY = 'firstViewTooltipDefaultActivity'
const STORAGE_KEY_2 = 'firstViewTooltipDefaultProfile'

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
    if (localStorage.getItem(STORAGE_KEY_2) === null) {
      localStorage.setItem(STORAGE_KEY_2, 'false')
    }
    this._showTooltip = true
  }

  _handleEditarActivity() {
    localStorage.setItem(STORAGE_KEY, 'true')
    const elem = this.shadowRoot.querySelector('#tooltipActivity')
    if (elem) {
      elem.opened = false
      elem.avoidClick = true
    }
  }

  _handleEditarProfile() {
    localStorage.setItem(STORAGE_KEY_2, 'true')
    const elem = this.shadowRoot.querySelector('#tooltipProfile')
    if (elem) {
      elem.opened = false
      elem.avoidClick = true
    }
  }

  get renderActivity() {
    const tooltipState = localStorage.getItem(STORAGE_KEY)
    const isOpen = tooltipState === 'false'
    return html`
      <div class="header">
        <my-titulo tag="h2">Actividad Reciente</my-titulo>
        <my-tooltip id="tooltipActivity" horizontal-placement="right" vertical-placement="bottom" ?opened=${isOpen}>
          <button id="btn" slot="invoker" @click=${this._handleEditarActivity}>Editar</button>
          <span slot="content">Tienes nuevas acciones disponibles.</span>
        </my-tooltip>
      </div>
    `
  }

  get renderProfile() {
    const tooltipState = localStorage.getItem(STORAGE_KEY_2)
    const isOpen = tooltipState === 'false'
    return html`
      <div class="header">
          <my-titulo tag="h2">Perfil de Usuario</my-titulo>
        <my-tooltip id="tooltipProfile" horizontal-placement="right" vertical-placement="bottom" ?opened=${isOpen}>
          <button id="btn-two" slot="invoker" @click=${this._handleEditarProfile}>Editar</button>
          <span slot="content">Tienes nuevas acciones disponibles.</span>
        </my-tooltip>
      </div>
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
          <div class="stack">
            ${this.renderActivity}
            ${this.renderProfile}
          </div>
        </div>
      </div>
    `
  }

  static get styles() {
    return css`
      :host {
        display: block;
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }

      .stack {
        display: flex;
        flex-direction: column;
        gap: 2rem;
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
