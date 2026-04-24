import { LitElement, css, html } from 'lit'
import './my-titulo.js'
import { SECTIONS } from './data/sections.js'

export class MyPantalla extends LitElement {
  static get properties() {
    return {
      titulo: { type: String },
      tag: { type: String },
      _openTooltips: { state: true },
    }
  }

  constructor() {
    super()
    this.titulo = ''
    this.tag = 'h1'
    this._openTooltips = Object.fromEntries(SECTIONS.map(s => [s.id, false]))
  }

  connectedCallback() {
    super.connectedCallback()
    const stored = JSON.parse(localStorage.getItem('futuraFirstView') || '{}')
    this._initStorage(stored)
    this._openTooltips = this._buildOpenTooltips(stored)
  }

  _initStorage(stored) {
    const defaults = {
      'welcomeFirstView': 'false',
      'firstBlueClick': 'false',
      'session': '0',
      ...Object.fromEntries(SECTIONS.filter(s => s.storageKey).map(s => [s.storageKey, 'false']))
    }

    let changed = false
    for (const [key, val] of Object.entries(defaults)) {
      if (!(key in stored)) {
        stored[key] = val
        changed = true
      }
    }
    if (changed) {
      localStorage.setItem('futuraFirstView', JSON.stringify(stored))
    }

    return stored
  }

  _buildOpenTooltips(stored) {
    const openTooltips = {}
    for (const { id, storageKey } of SECTIONS) {
      openTooltips[id] = storageKey ? stored[storageKey] === 'false' : false
    }
    return openTooltips
  }

  _handleEditar({ id, elementId, storageKey }) {
    if (storageKey) {
      const stored = JSON.parse(localStorage.getItem('futuraFirstView') || '{}')
      stored[storageKey] = 'true'
      localStorage.setItem('futuraFirstView', JSON.stringify(stored))
    }
    this._openTooltips = { ...this._openTooltips, [id]: false }
    const elem = this.shadowRoot.querySelector(`#${elementId}`)
    if (elem) {
      elem.opened = false
      elem.avoidClick = true
    }
  }

  _decorateWithTooltip(element, { id, elementId, content }) {
    return html`
      <my-tooltip
        id="${elementId}"
        horizontal-placement="right"
        vertical-placement="bottom"
        ?opened=${this._openTooltips[id]}
      >
        <span slot="invoker">${element}</span>
        <span slot="content">${content}</span>
      </my-tooltip>
    `
  }

  _renderSection(section) {
    const editBtn = html`<button @click=${() => this._handleEditar(section)}>
      Editar
    </button>`;
    const leftItem = section.storageKey ? this._decorateWithTooltip(editBtn, section) : editBtn;
      
    return html`
      <div class="header">
        <my-titulo tag="h2">${section.title}</my-titulo>
        ${leftItem}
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
            ${SECTIONS.map(s => this._renderSection(s))}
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
