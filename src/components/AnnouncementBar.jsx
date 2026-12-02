import { business } from '../data/business.js';

export default function AnnouncementBar() {
  return (
    <div className="announce" role="note">
      {business.announcement}
    </div>
  );
}
