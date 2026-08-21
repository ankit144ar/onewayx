import ComingSoonImage from "../../assets/images/coming-soon.png";
import "../../style/components/Card.scss";
export default function ComingSoon() {
  return (
    <>
      <div className="coming-soon-container">
        <img src={ComingSoonImage} width="100%" alt="coming soon" />
        <div className="coming-soon-content">
          <p>Coming Soon</p>
          <p>PAGE UNDER CONSTRUCTION</p>
        </div>
      </div>
    </>
  );
}
