
import './ProfileCard.css'

function ProfileCard({ name, email, designation, image, color }) {
  return (
    <div className="profile-card">
      <div
        className="card-header"
        style={{ backgroundColor: color }}
      ></div>

      <img
        src={image}
        alt={name}
        className="profile-image"
      />

      <div className="profile-details">
        <h2>{name}</h2>
        <p className="designation">{designation}</p>

        <hr />

        <p className="email-label">Email</p>
        <p className="email">{email}</p>
      </div>
    </div>
  )
}

export default ProfileCard
