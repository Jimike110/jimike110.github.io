import { Reveal } from '../ui/Reveal'
import { person } from "../../content/person";

const Portrait = () => {
  return (
    <Reveal>
      <div className="portrait">
        {/* <span className="portrait__caption">Plate 01 — Saint Petersburg</span> */}
        <span className="portrait__monogram">MO</span>
        <img
          className="portrait__image"
          src={person.portrait}
          alt="portrait image"
        />
      </div>
    </Reveal>
  );
};

export default Portrait;
