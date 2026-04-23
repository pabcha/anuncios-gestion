import { LitElement, css, html } from 'lit'

export class MyTooltip extends LitElement {
  static get properties() {
    return {
      opened: { type: Boolean, reflect: true },
      avoidClick: { type: Boolean, attribute: 'avoid-click', reflect: true },
      horizontalPlacement: { type: String, attribute: 'horizontal-placement', reflect: true },
      verticalPlacement: { type: String, attribute: 'vertical-placement', reflect: true },
    }
  }

  constructor() {
    super()
    this.opened = false
    this.avoidClick = false
    this.horizontalPlacement = 'center'
    this.verticalPlacement = 'top'
    this._onDocumentClick = this._onDocumentClick.bind(this)
  }

  connectedCallback() {
    super.connectedCallback()
    document.addEventListener('click', this._onDocumentClick)
  }

  disconnectedCallback() {
    super.disconnectedCallback()
    document.removeEventListener('click', this._onDocumentClick)
  }

  _onDocumentClick(e) {
    if (this.avoidClick) return
    if (this.opened && !this.contains(e.target) && e.target !== this) {
      this.opened = false
    }
  }

  _onInvokerClick(e) {
    e.stopPropagation()
    if (this.avoidClick) return
    this.opened = !this.opened
  }

  _tooltipStyles() {
    const h = this.horizontalPlacement || 'center'
    const v = this.verticalPlacement || 'top'

    const vertical = v === 'bottom'
      ? 'top: calc(100% + 8px); bottom: auto;'
      : 'bottom: calc(100% + 8px); top: auto;'

    let horizontal
    if (h === 'left') {
      horizontal = 'left: 0; right: auto; transform: none;'
    } else if (h === 'right') {
      horizontal = 'right: 0; left: auto; transform: none;'
    } else {
      horizontal = 'left: 50%; transform: translateX(-50%);'
    }

    return `${vertical} ${horizontal}`
  }

  render() {
    return html`
      <div class="wrapper">
        <div class="invoker" @click=${this._onInvokerClick}>
          <slot name="invoker"></slot>
        </div>
        <div class="bubble" style=${this._tooltipStyles()}>
          <slot name="content"></slot>
        </div>
      </div>
    `
  }

  static get styles() {
    return css`
      :host {
        display: inline-block;
        position: relative;
      }

      .wrapper {
        position: relative;
        display: inline-block;
      }

      .invoker {
        cursor: pointer;
        display: inline-block;
      }

      .bubble {
        display: none;
        position: absolute;
        z-index: 100;
        min-width: 160px;
        max-width: 260px;
        padding: 0.55em 1em;
        background: linear-gradient(135deg, #6c63ff, #48c9f0);
        color: #fff;
        font-size: 0.875rem;
        font-weight: 500;
        border-radius: 8px;
        box-shadow: 0 6px 24px rgba(108, 99, 255, 0.45), 0 2px 8px rgba(0,0,0,0.25);
        white-space: nowrap;
        pointer-events: none;
        animation: fadeIn 0.18s ease;
      }

      :host([opened]) .bubble {
        display: block;
      }

      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(4px); }
        to   { opacity: 1; transform: translateY(0); }
      }
    `
  }
}

window.customElements.define('my-tooltip', MyTooltip)
