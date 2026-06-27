import { FaStar } from 'react-icons/fa';
import '../style/rating.scss';

export default function Rating({ score }) {
  const rating = Number(score);
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="rating">
      {stars.map((star) => (
        <FaStar
          key={star}
          className={`star ${star <= rating ? 'filled' : 'empty'}`}
        />
      ))}
    </div>
  );
}
