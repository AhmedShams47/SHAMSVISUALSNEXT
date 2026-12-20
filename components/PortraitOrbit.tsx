export default function PortraitOrbit() {
  return <div className="portrait-orbit">
    <span className="portrait-glass">
      <img src="/images/portrait-orbit.webp" alt="Ahmed Shams" width={540} height={540}/>
    </span>
    <div className="dragon-orbit" aria-hidden="true">
      <img src="/images/amethyst-dragon.webp" alt="" />
    </div>
  </div>;
}
