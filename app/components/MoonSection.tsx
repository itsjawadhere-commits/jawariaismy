/* eslint-disable @next/next/no-img-element */
// The picture is the real phase over Pakistan on the evening of October 6, 2025:
// 99.6% lit, about twelve hours before full.
export default function MoonSection() {
  return (
    <section className="moon-section">
      <img src="/night/moon.webp" alt="" width={1100} height={1100} loading="lazy" />
      <div>
        <h3>October 6</h3>
        <p>
          The sky recorded the exact moment my life changed. This was the shape of the moon the
          night you became mine.
        </p>
      </div>
    </section>
  );
}
