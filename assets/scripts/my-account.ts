import { css, html, LitElement } from "lit";

/**
 * SNSなどのアカウントへのリンクカード．
 *
 * <my-account
 *   service="Bluesky"
 *   href="https://bsky.app/profile/askua.dev"
 *   icon="https://example.com/avatar.jpg"
 * >
 *   @askua.dev
 * </my-account>
 */
export class MyAccount extends LitElement {
  private service: string;
  private href: string;
  private icon?: string;

  static properties = {
    service: {},
    href: {},
    icon: {},
  };

  static styles = [
    css`
      :host {
        display: block;
      }
      a {
        display: flex;
        align-items: center;
        gap: 0.75em;
        padding: 0.75em 1em;
        border: solid 1px;
        color: inherit;
        font-family: sans-serif;
        text-decoration: none;
      }
      a:hover {
        background: rgba(0, 0, 0, 0.05);
      }
      img {
        width: 2.5em;
        height: 2.5em;
        border-radius: 50%;
        object-fit: cover;
        flex: none;
      }
      .text {
        display: flex;
        flex-direction: column;
        gap: 0.25em;
        min-width: 0;
      }
      .service {
        font-size: 0.8em;
        color: #666;
      }
      .handle {
        color: #366;
        text-decoration: underline;
      }
    `,
  ];

  constructor() {
    super();
    this.service = "Undefined Service";
    this.href = "#";
  }

  render() {
    return html`
      <a href="${this.href}" target="_blank" rel="noopener">
        ${this.icon ? html`<img alt="" src="${this.icon}">` : null}
        <span class="text">
          <span class="service">${this.service}</span>
          <span class="handle"><slot>Undefined Account</slot></span>
        </span>
      </a>
    `;
  }
}

customElements.define("my-account", MyAccount);

// .tsx のページから使うときの JSX 用型定義
declare global {
  namespace JSX {
    interface IntrinsicElements {
      "my-account": {
        service?: string;
        href?: string;
        icon?: string;
        children?: unknown;
      };
    }
  }
}
