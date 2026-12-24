/* eslint-disable @next/next/no-img-element */
export type GiftLook = {
  paper: 'berry' | 'pine' | 'blue' | 'cream';
  pattern: 'stripes' | 'dots' | 'plain';
  tall: number; // height of the box as a percentage of its width
};

function Ribbon() {
  return (
    <>
      <span className="ribbon" />
      <span className="ribbon ribbon-opened" />
    </>
  );
}

/**
 * A wrapped box of any proportion. The ribbon is there in both colours, so it
 * can fade from gold to rose once the box has been opened.
 */
export default function GiftBox({ look, opened }: { look: GiftLook; opened: boolean }) {
  return (
    <div
      className={`gift-box paper-${look.paper} pattern-${look.pattern}${opened ? ' is-opened' : ''}`}
      style={{ '--tall': look.tall } as React.CSSProperties}
      aria-hidden="true"
    >
      <div className="gift-body">
        <Ribbon />
      </div>
      <div className="gift-lid">
        <div className="gift-lid-turn">
          <Ribbon />
          <div className="gift-bow">
            <img src="/night/bow-gold.webp" alt="" />
            <img src="/night/bow-rose.webp" alt="" className="ribbon-opened" />
          </div>
        </div>
      </div>
    </div>
  );
}
