import cardData from '../data/CardData';
import '../App.scss';

function Card() {
  return (
    <div className="events-card-list">
      {cardData.map((card) => {
        const isRight = card.position === 'right';

        return (
          <article
            className={`event-card ${isRight ? 'event-card--right' : 'event-card--left'}`}
            key={card.id}
          >
            <div className="event-card__content">
              <div className="event-card__date">
                <span>{card.day}</span>
                <p>{card.month}</p>
              </div>

              <div className="event-card__info">
                <h3>{card.title}</h3>
                <div className="event-card__location">
                  <img src="/geo.png" alt="" />
                  <span>{card.location}</span>
                </div>
                <a href="#" className="event-card__link">
                  See More Details
                </a>
              </div>
            </div>

            <img className="event-card__image" src={card.image} alt={card.title} />
          </article>
        );
      })}
    </div>
  );
}

export default Card;
