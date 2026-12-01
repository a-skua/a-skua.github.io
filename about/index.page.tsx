export const title = "About";

export const layout = "layouts/main.njk";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "my-book": {
        "img-alt"?: string;
        "img-src"?: string;
        children?: JSX.Children;
      };
      "my-account": {
        service?: string;
        href?: string;
        icon?: string;
        children?: JSX.Children;
      };
    }
  }
}

export default () => (
  <>
    <p>
      <a href="https://recruit.monicle.co.jp/" target="_blank">
        株式会社モニクル
      </a>に所属するソフトウェアエンジニア．
    </p>
    <div class="accounts">
      <my-account
        service="Bluesky"
        href="https://bsky.app/profile/askua.dev"
        icon="https://cdn.bsky.app/img/avatar/plain/did:plc:j3tjebh4s7x3ltf2vsxgevuv/bafkreicqafl75kuhti76dwtfyhidh5fvtcq4tyn7zynhktcegit3ksa4fy"
      >
        @askua.dev
      </my-account>
      <my-account
        service="X"
        href="https://x.com/a_skua"
        icon="https://pbs.twimg.com/profile_images/1983185766923878400/B1X9J-1F_200x200.jpg"
      >
        @a_skua
      </my-account>
    </div>
    <script type="module" src="/assets/scripts/my-account.js"></script>
  </>
);
