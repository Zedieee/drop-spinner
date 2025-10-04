import { dropSpinner, DropSpinnerOptions } from './functions';

/**
 * Web Component: <drop-spinner>
 * Uso:
 * <drop-spinner items='["A","B","C"]' animation-speed="1000" circle-size="200"></drop-spinner>
 *
 * Puedes escuchar el evento 'pick' para saber el resultado:
 * el.addEventListener('pick', e => console.log(e.detail.item));
 */
export class DropSpinnerElement extends HTMLElement {
  private items: string[] = [];
  private animationSpeed: number = 1000;
  private circleSize: number = 200;
  private selected: string | null = null;
  private dropping = false;
  private shadow: ShadowRoot;

  constructor() {
    super();
    this.shadow = this.attachShadow({ mode: 'open' });
  }

  static get observedAttributes() {
    return ['items', 'animation-speed', 'circle-size'];
  }

  attributeChangedCallback(name: string, oldValue: string, newValue: string) {
    if (name === 'items') {
      try {
        this.items = JSON.parse(newValue);
      } catch {
        this.items = [];
      }
    }
    if (name === 'animation-speed') {
      this.animationSpeed = Number(newValue) || 1000;
    }
    if (name === 'circle-size') {
      this.circleSize = Number(newValue) || 200;
    }
    this.render();
  }

  connectedCallback() {
    this.render();
  }

  private handlePick = () => {
    this.dropping = false;
    const picked = dropSpinner({ items: this.items });
    setTimeout(() => {
      this.selected = picked;
      this.dropping = true;
      this.render();
      this.dispatchEvent(new CustomEvent('pick', { detail: { item: picked } }));
    }, 100);
    this.render();
  };

  private render() {
    const { circleSize, animationSpeed, selected, dropping } = this;
    this.shadow.innerHTML = `
      <style>
        .circle {
          width: ${circleSize}px;
          height: ${circleSize}px;
          border-radius: 50%;
          border: 2px solid #888;
          margin: 0 auto;
          position: relative;
          overflow: hidden;
          background: #f9f9f9;
        }
        .drop-anim {
          animation: drop-keyframes ${animationSpeed}ms cubic-bezier(.5,1.5,.5,1) forwards;
        }
        @keyframes drop-keyframes {
          0% { transform: translate(-50%, -100%); }
          100% { transform: translate(-50%, ${circleSize / 2 - 20}px); }
        }
        .item {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translate(-50%, -100%);
          font-size: 24px;
          font-weight: bold;
          background: #fff;
          border-radius: 12px;
          padding: 8px 16px;
          box-shadow: 0 2px 8px #0002;
          transition: none;
        }
        button {
          margin-top: 24px;
          padding: 8px 24px;
          font-size: 18px;
          cursor: pointer;
        }
        .center { text-align: center; }
      </style>
      <div class="center">
        <div class="circle">
          ${selected ? `
            <div class="item${dropping ? ' drop-anim' : ''}">
              ${selected.startsWith('http') ? `<img src="${selected}" alt="item" style="max-width:80px;max-height:80px;" />` : selected}
            </div>
          ` : ''}
        </div>
        <button id="pick-btn">¡Sortear!</button>
      </div>
    `;
    this.shadow.querySelector('#pick-btn')?.addEventListener('click', this.handlePick);
  }
}

customElements.define('drop-spinner', DropSpinnerElement);
