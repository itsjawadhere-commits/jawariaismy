/* eslint-disable @next/next/no-img-element */
/**
 * The wrapped box. Its three parts are ready-made pictures of the same size, so
 * a phone only has to move them, never redraw them, while the box opens.
 */
export default function GiftBox() {
  return (
    <div className="gift-box" aria-hidden="true">
      <img src="/night/gift-box.webp" alt="" />
      <div className="gift-lid">
        <div className="gift-lid-turn">
          <img src="/night/gift-lid.webp" alt="" />
          <img className="gift-bow" src="/night/gift-bow.webp" alt="" />
        </div>
      </div>
    </div>
  );
}
